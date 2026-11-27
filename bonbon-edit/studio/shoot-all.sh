#!/bin/bash
# Rend toutes les images : site (produits, hero) et vidéo (plans verticaux + rotation 3D).
set -e
cd "$(dirname "$0")/.."
node studio/shoot.cjs ../bonbon-site/images oursons:1000:1000 sucettes:1000:1000 boules:1000:1000 guimauves:1000:1000 papillotes:1000:1000 acidules:1000:1000 melange:1800:1000:0:hero
node studio/shoot.cjs public/shots oursons:1080:1920:0.02 sucettes:1080:1920:0 boules:1080:1920:0.03 guimauves:1080:1920:0.01 papillotes:1080:1920:0.02 acidules:1080:1920:0.04 melange:1080:1920:0.5:melange-tall
jobs=(); for i in $(seq 0 35); do jobs+=("melange:1080:1920:$(python3 -c "print(round($i*0.004,4))"):spin-$(printf %02d $i)"); done
node studio/shoot.cjs public/spin "${jobs[@]}"
