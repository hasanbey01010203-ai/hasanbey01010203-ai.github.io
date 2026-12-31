cd "$(dirname "$0")/.."; for q in ".62 " ".26 _d"; do set -- $q; export KALITE=$1 EK=$2; for a in haydut korsan kukla bekci; do node pisir/pis.mjs $a & done; wait; done
