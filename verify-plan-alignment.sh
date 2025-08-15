#!/bin/bash

# 🔍 VERIFICATION SCRIPT - PLAN.md vs VitePress Alignment
# 🚨 CRITICAL: Run this before any development work

echo "🔍 VERIFYING PLAN.md ALIGNMENT ACROSS ALL DOCUMENTATION..."
echo "=================================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Initialize counters
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0

# Function to check alignment
check_alignment() {
    local check_name="$1"
    local expected="$2"
    local actual="$3"
    
    TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
    
    if [[ "$expected" == "$actual" ]]; then
        echo -e "${GREEN}✅ $check_name: PASSED${NC}"
        PASSED_CHECKS=$((PASSED_CHECKS + 1))
    else
        echo -e "${RED}❌ $check_name: FAILED${NC}"
        echo -e "   Expected: $expected"
        echo -e "   Found:    $actual"
        FAILED_CHECKS=$((FAILED_CHECKS + 1))
    fi
}

echo ""
echo "📋 CHECKING PHASE NAMES..."

# Check Phase 0
phase0_expected="Version Verification & Compatibility"
phase0_actual=$(grep -A1 "Phase 0" packages/docs/docs/master-plan/phases.md | grep -o "Version Verification & Compatibility" | head -1)
check_alignment "Phase 0" "$phase0_expected" "$phase0_actual"

# Check Phase 0.5
phase05_expected="Installation Planning & Automation"
phase05_actual=$(grep -A1 "Phase 0.5" packages/docs/docs/master-plan/phases.md | head -1 | grep -o "Installation Planning & Automation" | head -1)
check_alignment "Phase 0.5" "$phase05_expected" "$phase05_actual"

# Check Phase 1
phase1_expected="Documentation Infrastructure + VitePress"
phase1_actual=$(grep -A1 "Phase 1" packages/docs/docs/master-plan/phases.md | grep -o "Documentation Infrastructure + VitePress" | head -1)
check_alignment "Phase 1" "$phase1_expected" "$phase1_actual"

# Check Phase 2
phase2_expected="Development Tools & Error Handling"
phase2_actual=$(grep -A1 "Phase 2" packages/docs/docs/master-plan/phases.md | grep -o "Development Tools & Error Handling" | head -1)
check_alignment "Phase 2" "$phase2_expected" "$phase2_actual"

# Check Phase 3
phase3_expected="Testing Framework & Monitoring"
phase3_actual=$(grep -A1 "Phase 3" packages/docs/docs/master-plan/phases.md | grep -o "Testing Framework & Monitoring" | head -1)
check_alignment "Phase 3" "$phase3_expected" "$phase3_actual"

echo ""
echo "🛠️ CHECKING TECH STACK VERSIONS..."

# Check Nuxt version
nuxt_expected="4.0.3"
nuxt_actual=$(grep -o "4\.0\.3" packages/docs/docs/tech-stack.md | head -1)
check_alignment "Nuxt Version" "$nuxt_expected" "$nuxt_actual"

# Check Vue version
vue_expected="3.5.18"
vue_actual=$(grep -o "3\.5\.18" packages/docs/docs/tech-stack.md | head -1)
check_alignment "Vue Version" "$vue_expected" "$vue_actual"

# Check TypeScript version
ts_expected="5.9.2"
ts_actual=$(grep -o "5\.9\.2" packages/docs/docs/tech-stack.md | head -1)
check_alignment "TypeScript Version" "$ts_expected" "$ts_actual"

echo ""
echo "🎯 CHECKING SUCCESS CRITERIA..."

# Check Core Web Vitals
cwp_expected="LCP < 2.5s, FID < 100ms, CLS < 0.1"
cwp_actual=$(grep -o "LCP < 2\.5s, FID < 100ms, CLS < 0\.1" packages/docs/docs/master-plan/technical-standards.md | head -1)
check_alignment "Core Web Vitals" "$cwp_expected" "$cwp_actual"

# Check WCAG standards
wcag_expected="WCAG 3.0 where applicable, WCAG 2.1 AA as baseline"
wcag_actual=$(grep -o "WCAG 3\.0 where applicable, WCAG 2\.1 AA as baseline" packages/docs/docs/master-plan/technical-standards.md | head -1)
check_alignment "WCAG Standards" "$wcag_expected" "$wcag_actual"

echo ""
echo "=================================================="
echo "📊 VERIFICATION RESULTS:"
echo "=================================================="

if [ $FAILED_CHECKS -eq 0 ]; then
    echo -e "${GREEN}🎯 ALL DOCUMENTATION IS PERFECTLY ALIGNED WITH PLAN.md${NC}"
    echo -e "${GREEN}✅ Total Checks: $TOTAL_CHECKS${NC}"
    echo -e "${GREEN}✅ Passed: $PASSED_CHECKS${NC}"
    echo -e "${GREEN}✅ Failed: $FAILED_CHECKS${NC}"
    echo ""
    echo -e "${GREEN}🚀 READY TO PROCEED WITH DEVELOPMENT!${NC}"
    exit 0
else
    echo -e "${RED}❌ MISALIGNMENTS DETECTED!${NC}"
    echo -e "${RED}✅ Total Checks: $TOTAL_CHECKS${NC}"
    echo -e "${RED}✅ Passed: $PASSED_CHECKS${NC}"
    echo -e "${RED}❌ Failed: $FAILED_CHECKS${NC}"
    echo ""
    echo -e "${RED}🚨 ACTION REQUIRED: Fix all misalignments before proceeding!${NC}"
    echo -e "${RED}🚨 PLAN.md is the source of truth - align all documentation!${NC}"
    exit 1
fi
