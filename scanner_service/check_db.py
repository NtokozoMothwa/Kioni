from database import get_all_scans
scans = get_all_scans()
print(f"Database initialized. Current scans: {len(scans)}")
