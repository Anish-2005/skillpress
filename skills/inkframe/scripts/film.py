"""Scan timing and low-resolution luma for every frame. Compare the finished encode."""
import json, subprocess as sp, sys
from pathlib import Path
from fractions import Fraction


def probe(path):
    data = json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',path]))
    video = next(s for s in data['streams'] if s['codec_type']=='video')
    audio = next((s for s in data['streams'] if s['codec_type']=='audio'),{})
    times = json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_frames',
        '-show_entries','frame=best_effort_timestamp_time','-of','json',path]))['frames']
    pts = [float(t['best_effort_timestamp_time']) for t in times]
    rate = video['avg_frame_rate']
    delta = 1/float(Fraction(rate))
    cmd = ['ffmpeg','-v','error','-xerror','-i',path,'-map','0:v:0','-vf','scale=48:48,format=gray','-vsync','0','-f','rawvideo','-']
    prev, rows = None, []
    with sp.Popen(cmd,stdout=sp.PIPE) as process:
        while (buf:=process.stdout.read(2304)):
            if len(buf)!=2304:
                raise ValueError('Incomplete decoded frame')
            change = sum(abs(a-b) for a,b in zip(prev,buf))/2304 if prev else 0
            rows.append([len(rows),pts[len(rows)],round(change,3),round(sum(buf)/2304,2)])
            prev = buf
        if process.wait() or len(rows)!=len(pts):
            raise ValueError('Frame decode mismatch')
    return dict(width=video['width'],height=video['height'],fps=rate,frames=len(rows),
        seconds=float(video.get('duration',data['format'].get('duration',pts[-1]-pts[0]+delta))),
        audio_channels=audio.get('channels',0),audio_seconds=audio.get('duration'),audio_start=audio.get('start_time'),
        video_start=pts[0],rotation=[x['rotation'] for x in video.get('side_data_list',[]) if 'rotation' in x],
        irregular=any(abs(b-a-delta)>max(.001,delta*.05) for a,b in zip(pts,pts[1:])),
        possible_cuts=[i for i,t,d,l in rows if d>24],
        columns=['frame','pts','mean_abs_luma_change','mean_luma'],samples=rows)


def verify(actual, spec):
    errors = [k for k in ['width','height','frames'] if actual[k]!=spec[k]]
    fps = Fraction(str(spec['fps']))
    if abs(float(Fraction(actual['fps'])-fps))>.001 or actual['irregular']:
        errors.append('cadence')
    length = spec['frames']/float(fps)
    if abs(actual['seconds']-length)>1/float(fps):
        errors.append('duration')
    if spec.get('audio'):
        if actual['audio_channels']<spec.get('channels',1):
            errors.append('audio channels')
        if actual['audio_seconds'] is None or abs(float(actual['audio_seconds'])-length)>.08:
            errors.append('audio length')
        if actual['audio_start'] is None or abs(float(actual['audio_start'])-actual['video_start'])>.05:
            errors.append('audio offset')
    return errors


if __name__=='__main__':
    if len(sys.argv) not in (3,4):
        sys.exit('film.py INPUT REPORT.json [EXPECTED.json]')
    report = probe(sys.argv[1])
    Path(sys.argv[2]).write_text(json.dumps(report))
    print({k:v for k,v in report.items() if k not in ('samples','possible_cuts')})
    if len(sys.argv)==4:
        errors = verify(report,json.loads(Path(sys.argv[3]).read_text()))
        if errors:
            sys.exit('Mismatch: '+', '.join(errors))
