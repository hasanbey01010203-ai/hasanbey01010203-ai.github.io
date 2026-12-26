#!/bin/bash
# Google Cloud Shell içinde çalışır: site kurallarını yükler, adı verilen üyeyi yönetici yapar.
# curl -sf https://hasanbey01010203-ai.github.io/site-kaynak/kur.sh | bash -s UYE_ADI
P=kryze-f1ce2; B="https://firestore.googleapis.com/v1/projects/$P/databases/(default)/documents"; AD=$(echo "$1" | tr 'A-Z' 'a-z')
mkdir -p ~/k && cd ~/k && curl -sfO https://hasanbey01010203-ai.github.io/site-kaynak/firestore.rules && echo '{"firestore":{"rules":"firestore.rules"}}' > firebase.json && firebase deploy --only firestore:rules --project $P < /dev/null || { echo "OLMADI: kurallar yüklenemedi"; exit 1; }
[ -z "$AD" ] && { echo "TAMAM: kurallar yüklendi"; exit 0; }
U=$(curl -s "$B/adlar/$AD" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("fields",{}).get("uid",{}).get("stringValue",""))')
[ -z "$U" ] && { echo "OLMADI: $AD adında üye yok. Önce sitede hesap aç."; exit 1; }
R=$(curl -s -X PATCH -H "Authorization: Bearer $(gcloud auth print-access-token < /dev/null)" -H "x-goog-user-project: $P" -H 'Content-Type: application/json' -d '{"fields":{}}' "$B/yonetici/$U")
# hesap eskiden gerçek postayla açıldıysa artık yalnız kullanıcı adıyla girilsin (şifre aynı kalır)
curl -s -X POST -H "Authorization: Bearer $(gcloud auth print-access-token < /dev/null)" -H "x-goog-user-project: $P" -H 'Content-Type: application/json' -d "{\"localId\":\"$U\",\"email\":\"$AD@hasanbey01010203-ai.github.io\"}" "https://identitytoolkit.googleapis.com/v1/projects/$P/accounts:update" | grep -q '"localId"' && echo "TAMAM: $AD artık yalnız kullanıcı adı ve şifreyle girer" || echo "NOT: giriş adı çevrilemedi, bir kez e-postayla giriş yap"
echo "$R" | grep -q '"updateTime"' && echo "TAMAM: $AD artık yönetici" || { echo "$R"; echo "OLMADI: yönetici yapılamadı"; exit 1; }
