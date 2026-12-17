import shutil, os

sync_groups = [
    ("portal.html", [
        "frontend/portal.html",
        "backend/src/main/resources/static/portal.html",
    ]),
    ("login.html", [
        "frontend/login.html",
        "backend/src/main/resources/static/login.html",
        "../ciphercore-landing/login.html",
    ]),
    ("index.html", [
        "frontend/index.html",
        "backend/src/main/resources/static/index.html",
        "frontend/landing.html",
        "backend/src/main/resources/static/landing.html",
        "../ciphercore-landing/index.html",
    ]),
    ("lab_facility_photo.jpg", [
        "frontend/lab_facility_photo.jpg",
        "backend/src/main/resources/static/lab_facility_photo.jpg",
        "../ciphercore-landing/lab_facility_photo.jpg",
    ]),
    ("three.min.js", [
        "frontend/three.min.js",
        "backend/src/main/resources/static/three.min.js",
    ]),
]

for src, destinations in sync_groups:
    if not os.path.exists(src):
        continue
    print(f"--- Syncing {src} ---")
    for dst in destinations:
        parent = os.path.dirname(dst)
        if not parent or os.path.exists(parent):
            shutil.copyfile(src, dst)
            print(f"Synced {src} -> {dst} ({os.path.getsize(dst)} bytes)")

print("\nAll mirrors synced successfully!")
