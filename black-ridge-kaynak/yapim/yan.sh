cd /tmp/claude-0/s/992365255659/scratchpad/br/s; a=(); for f in "$@"; do a+=(-i $f.jpg); done; ffmpeg -v error -y "${a[@]}" -filter_complex "[0][1]hstack[a];[2][3]hstack[b];[a][b]vstack" h.jpg
