# 🔧 Fix Appointments - Remove N/A Doctor Names

## 🎯 What This Does

This script will:
1. ✅ **Fix** appointments with valid doctorId (updates doctor name)
2. 🗑️ **Delete** appointments with invalid/missing doctor info

---

## 🚀 How to Run

### Step 1: Stop Your Servers
Press **Ctrl + C** in your terminal to stop the running app.

### Step 2: Run the Fix Script
```bash
npm run fix-appointments
```

### Step 3: Wait for Completion
You'll see:
```
🚀 Starting appointment fix script...
✅ MongoDB connected!

Found 2 appointments
🔧 Fixing appointment 6906fb456929cb020fec96e3...
✅ Fixed appointment 6906fb456929cb020fec96e3
🔧 Fixing appointment 69074c85de295bd8615477b9...
✅ Fixed appointment 69074c85de295bd8615477b9

=== Summary ===
✅ Fixed: 2
🗑️  Deleted: 0
📊 Total processed: 2
```

### Step 4: Restart Your App
```bash
npm run dev
```

### Step 5: Refresh Browser
Open http://localhost:3000 and check **My Appointments** - you should now see doctor names!

---

## 📊 What the Script Does

### For Each Appointment:

#### ✅ **Has Valid Doctor ID:**
- Finds the doctor from database
- Updates doctorInfo with:
  - Doctor name
  - Specialization
  - Phone number
- Saves the fixed appointment

#### 🗑️ **No Valid Doctor ID:**
- Deletes the appointment
- Shows in red in the output

---

## 🧪 Expected Output

### Successful Fix:
```
Found 2 appointments
🔧 Fixing appointment abc123...
✅ Fixed appointment abc123

=== Summary ===
✅ Fixed: 2
🗑️  Deleted: 0
```

### Some Deleted:
```
Found 3 appointments
✅ Fixed appointment abc123
🗑️ Deleted appointment xyz789 (no doctor found)

=== Summary ===
✅ Fixed: 1
🗑️  Deleted: 1
```

---

## ⚠️ Important Notes

### Before Running:
- ✅ Make sure MongoDB is connected
- ✅ Stop your dev server (Ctrl + C)
- ✅ Have your .env file configured

### After Running:
- ✅ Restart your app: `npm run dev`
- ✅ Refresh browser
- ✅ Check appointments page

---

## 🎨 What You'll See After Fix

### Before:
```
┌──────────────────────────────┐
│ Doctor Info: N/A             │
│ Date: 02-11-2025            │
│ Phone: 9951582075           │
└──────────────────────────────┘
```

### After:
```
┌──────────────────────────────┐
│ Dr. John Smith              │
│ Cardiologist                │
│ 📞 555-1234                 │
│ Date: 02-11-2025            │
│ Your Phone: 9951582075      │
└──────────────────────────────┘
```

---

## 🔍 Troubleshooting

### Error: "Cannot connect to MongoDB"
**Solution:** 
- Check your .env file has MONGO_URL
- Make sure MongoDB Atlas allows your IP
- Try: `npm run dev` first to test connection

### Error: "Module not found"
**Solution:**
- Run: `npm install`
- Make sure you're in project root directory

### Script runs but no changes
**Solution:**
- Check if appointments have doctorId field
- Run script again
- Check MongoDB connection

---

## 📝 Manual Alternative

If the script doesn't work, you can:

### Option 1: Delete from MongoDB Atlas
1. Go to https://cloud.mongodb.com
2. Click "Browse Collections"
3. Find "appointments" collection
4. Delete the N/A appointments manually

### Option 2: Delete and Re-book
1. In your app, delete old appointments
2. Book new appointments with phone number
3. New ones will have doctor names

---

## ✅ Verification

### Check if it worked:
1. Run: `npm run dev`
2. Open: http://localhost:3000
3. Login and go to **My Appointments**
4. Doctor Info column should show:
   - ✅ Doctor name
   - ✅ Specialization
   - ✅ Phone number

---

## 🎉 Success!

If you see doctor names in the appointments table, the fix worked! 

### What's Fixed:
- ✅ Doctor names displayed
- ✅ Specialization shown
- ✅ Doctor phone numbers visible
- ✅ Proper data format

---

## 🚀 Quick Commands Reference

```bash
# Stop servers
Ctrl + C

# Fix appointments
npm run fix-appointments

# Restart app
npm run dev

# Refresh browser
http://localhost:3000
```

---

**Your appointments should now show doctor information correctly! 🎊**
