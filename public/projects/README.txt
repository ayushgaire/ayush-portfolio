==============================================
  Project & client images
==============================================

All project/client cards use real, optimized screenshots
(~1280px, <300KB each for fast loading):

  Featured (src/data/content.js → PROJECTS):
    - nepaldisaster.jpg   (screenshot of nepaldisaster.com)
    - namaste-kalika.jpg  (screenshot of namastekalika.com)
    - nepalbuddy.jpg      (screenshot of nepalbuddy.com)
    - foresight.jpg       (screenshot/mockup of the FORESIGHT prototype)

  Earlier work (src/data/content.js → EARLIER_WORK):
    - farmfix.jpg, krystal-klean.jpg, raman-project.jpg,
      gedion-project.jpg, thebasicgame.jpg

To refresh any screenshot later, capture the homepage and
compress it (macOS):

  sips -Z 1280 -s format jpeg -s formatOptions 82 in.png --out name.jpg

Filenames must match the `image` paths in src/data/content.js.
No code changes are needed if you keep the same filename.
