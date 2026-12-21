"""Rank whole-second excerpt starts and propose local transient times."""
import json
import subprocess
import sys
import numpy as np


def analyze(x, length):
    sr, hop = 16000, 320
    if length<=0 or not np.isfinite(length) or len(x)<sr*length:
        raise ValueError('Need a positive interval within the recording')
    if np.max(np.abs(x))<1e-5:
        raise ValueError('No usable signal')
    x=x[:len(x)//hop*hop].reshape(-1,hop)
    energy=np.sqrt(np.mean(x*x,axis=1))
    e=energy/max(np.percentile(energy,95),1e-6)
    flux=[]
    previous=np.zeros(hop//2+1)
    window=np.hanning(hop)
    for j in range(0,len(x),1024):
        spectra=np.abs(np.fft.rfft(x[j:j+1024]*window))
        flux.extend(np.maximum(0,np.diff(spectra,axis=0,prepend=previous[None,:])).mean(axis=1))
        previous=spectra[-1]
    f=np.array(flux)
    f/=max(np.percentile(f,95),1e-6)
    size=max(2,round(length*50))
    if size>len(e):
        raise ValueError('Excerpt too short for 20 ms analysis grid')
    def rank(i):
        a=e[i:i+size]
        return float(a.mean()+.35*f[i:i+size].std()+.4*(a[size//2:].mean()-a[:size//2].mean()))
    choices=sorted(range(0,len(e)-size+1,50),key=rank,reverse=True)
    start=choices[0]
    block=f[start:start+size]
    hits=[]
    for i in np.argsort(-block):
        if block[i]<max(.2,block.mean()+block.std()):
            break
        if all(abs(int(i)-j)>=9 for j in hits):
            hits.append(int(i))
    return dict(start_seconds=start/50,duration=length,alternatives=[j/50 for j in choices[1:4]],
                local_onsets=[i/50 for i in sorted(hits)])


if __name__=='__main__':
    pcm=subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-vn','-ac','1','-ar','16000','-f','f32le','-'])
    print(json.dumps(analyze(np.frombuffer(pcm,dtype='<f4'),float(sys.argv[2])),indent=2))
