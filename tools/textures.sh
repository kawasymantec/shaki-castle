#!/bin/bash
set -eu
# Pack AO into the albedo and store roughness in the blue channel of the normal map.
src=${1:-/tmp/ref}
out=public/art
pack() {
 local prefix="$src/$1" s="$3"
 convert "${prefix}_diff_${4:-2}k.jpg" "(" "${prefix}_ao_${4:-2}k.jpg" -level 0,92% ")" -compose multiply -composite -resize "$s" -quality 88 "$out/$2.webp"
 convert "(" "${prefix}_nor_gl_${4:-2}k.jpg" -channel RG -separate +channel ")" "${prefix}_rough_${4:-2}k.jpg" -set colorspace sRGB -combine -resize "$s" -sampling-factor 4:4:4 -quality 84 "$out/$2-n.jpg"
 if [[ "$2" = "pave" || "$2" = "flag" || "$2" = "tile" ]]; then convert "${prefix}_disp_${4:-2}k.jpg" -resize 256 -depth 8 gray:"$out/$2.h"; fi
}
pack castle_wall_slates wall 1024
pack rustic_stone_wall blocks 768
pack old_stone_wall rubble 1024
pack cobblestone_floor_07 pave 1536
pack monastery_stone_floor flag 1024
pack rock_boulder_dry rock 768
pack medieval_wood door 1024
for s in kloppenheim_06 evening_road_01; do
 convert "$src/../${s}_puresky.jpg" -resize 3072x -gravity north -crop 3072x792+0+0 +repage -quality 91 "$out/$s.webp"
done
pack brown_brick_02 brick 1024 1
pack roof_slates_02 roof 512 1
pack square_brick_floor tile 768 1
pack grass_ground grass 512 1
pack bark_brown_02 bark 512 1
