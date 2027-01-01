#!/bin/bash
# ysr.sh ad us yetenek uzaklık t,t,… [fx] → tek yetenek şeridi _s_<ad><us><y>.png
echo "{\"ad\":\"$1$2$3\",\"sut\":12,\"w\":190,\"h\":190,\"g\":0,\"L\":[{\"a\":\"$1\",\"us\":$2,\"dayan\":1,\"fx\":${6:-0},\"yy\":1,\"cam\":[4.4,1.6,0.8],\"bak\":[0,1,0.8],\"d\":[[0,$4,\"bogac\"]],\"gir\":[[0,{\"yet\":$3}]],\"kare\":[$5]}]}"
