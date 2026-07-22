#!/bin/bash
# Generate curated images for the nonprofit website (background batch)
# Sizes must be multiples of 32, 512-2880px, max pixels < 2^22.
cd /home/z/my-project
mkdir -p public/images

gen() {
  local out="$1"; local prompt="$2"; local size="$3"
  if [ -f "$out" ]; then echo "skip $out"; return; fi
  echo "generating $out ($size)"
  z-ai image -p "$prompt" -o "$out" -s "$size" || echo "FAIL $out"
}

gen "public/images/hero.png" "Diverse group of South Asian volunteers and community workers smiling together outdoors at a charity event, warm golden sunlight, documentary photography, hopeful uplifting mood, deep blue sky, high quality, detailed" "1344x768"
gen "public/images/prog-education.png" "Bangladeshi children studying in a bright rural classroom with books, nonprofit education program, documentary photography, warm natural light, hopeful, high quality" "1024x1024"
gen "public/images/prog-health.png" "Doctors and volunteers running a free health camp in a Bangladesh village, patients waiting, medical care, documentary photography, warm light, high quality" "1024x1024"
gen "public/images/prog-environment.png" "Young volunteers planting trees on a riverbank in Bangladesh, environmental cleanup, green nature, golden hour, documentary photography, high quality" "1024x1024"
gen "public/images/prog-food.png" "Volunteers distributing food relief packages to families in need, rice and supplies, nonprofit charity, documentary photography, warm light, high quality" "1024x1024"
gen "public/images/prog-women.png" "Bangladeshi women in a vocational sewing training workshop, empowerment program, sewing machines, bright room, documentary photography, high quality" "1024x1024"
gen "public/images/prog-disaster.png" "Emergency relief volunteers distributing blankets and supplies after a flood in Bangladesh, humanitarian aid, documentary photography, high quality" "1024x1024"
gen "public/images/event-1.png" "Annual charity fundraising gala dinner, community hall decorated, people gathered, warm lighting, nonprofit event, documentary photography, high quality" "1344x768"
gen "public/images/event-2.png" "Free medical camp tent in a Bangladesh village, doctors checking patients, outdoor clinic, documentary photography, high quality" "1344x768"
gen "public/images/event-3.png" "Large tree planting drive with many volunteers in green fields, environmental event, Bangladesh, documentary photography, high quality" "1344x768"
gen "public/images/g1.png" "Volunteers handing out winter clothes to children in a Bangladesh village, charity, documentary photography, high quality" "1024x1024"
gen "public/images/g2.png" "Group of happy school children with new backpacks and books, education donation, documentary photography, high quality" "1024x1024"
gen "public/images/g3.png" "Community clean-up drive by a river, volunteers collecting waste, environmental action, documentary photography, high quality" "1024x1024"
gen "public/images/g4.png" "Blood donation camp, nurses and donors, indoor community hall, documentary photography, high quality" "1024x1024"
gen "public/images/g5.png" "Women skill training graduation ceremony, certificates, smiles, empowerment, documentary photography, high quality" "1024x1024"
gen "public/images/g6.png" "Flood relief boat distributing supplies to stranded families, humanitarian aid Bangladesh, documentary photography, high quality" "1024x1024"
gen "public/images/mission.png" "Hands of diverse volunteers joining together in a circle, teamwork and community, top view, warm light, documentary photography, high quality" "1344x768"
echo "IMAGE_GEN_DONE"
