# kareleri filme cevir: son yarim saniye basa karisir, donguye ek yeri belli olmaz. sh kod.sh oyun kalite [suzgec]
o=$1; q=$2; f=${3:-null}; D=../../site/film; mkdir -p $D
N=$(ls film/$o | wc -l); K=12; M=$((N-K))
ffmpeg -v error -y -framerate 24 -start_number 0 -i film/$o/%04d.jpg -threads 1 -filter_complex "[0]split=3[a][b][c];[a]trim=start_frame=$K:end_frame=$M,setpts=PTS-STARTPTS[orta];[b]trim=start_frame=$M,setpts=PTS-STARTPTS[son];[c]trim=end_frame=$K,setpts=PTS-STARTPTS[bas];[son][bas]blend=all_expr='A*(1-(N+.5)/$K)+B*((N+.5)/$K)'[gec];[orta][gec]concat=n=2:v=1,fps=24,$f,format=yuv420p" -c:v libx264 -preset slow -crf $q -movflags +faststart -an $D/$o.mp4
ls -la $D/$o.mp4
