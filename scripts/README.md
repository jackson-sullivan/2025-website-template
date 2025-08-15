# 🛠️ Utility Scripts

This folder contains utility scripts for verification, maintenance, and development tasks.

## 📜 **Available Scripts**

### **🔍 Documentation Verification**
- **[verify-plan-alignment.sh](./verify-plan-alignment.sh)** - Basic verification script for PLAN.md alignment
- **[verify-plan-alignment-enhanced.sh](./verify-plan-alignment-enhanced.sh)** - Enhanced verification that checks actual phase content

## 🎯 **Usage**

### **Basic Verification**
```bash
./scripts/verify-plan-alignment.sh
```

### **Enhanced Verification (Recommended)**
```bash
./scripts/verify-plan-alignment-enhanced.sh
```

## 🚀 **When to Use**

- **Before starting development** - Ensure documentation is aligned
- **After making changes** - Verify everything is still synchronized
- **Quality assurance** - Check that the plan remains accurate

## 📋 **What They Check**

### **Basic Verification**
- Phase names
- Tech stack versions
- Success criteria

### **Enhanced Verification**
- Actual phase content alignment
- Phase descriptions accuracy
- Content synchronization across all documents

## ⚠️ **Important Notes**

- **Run from project root**: `./scripts/verify-plan-alignment.sh`
- **Make scripts executable**: `chmod +x scripts/*.sh`
- **Fix any misalignments** before proceeding with development

---

**These scripts ensure your documentation system remains perfectly synchronized as you develop!**
