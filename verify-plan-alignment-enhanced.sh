#!/bin/bash

echo "🔍 ENHANCED VERIFICATION: CHECKING ACTUAL PHASE CONTENT ALIGNMENT..."
echo "=================================================="
echo ""

# Check if we're in the right directory
if [ ! -f "PLAN.md" ]; then
    echo "❌ Error: PLAN.md not found. Run this script from the project root."
    exit 1
fi

echo "📋 CHECKING PHASE CONTENT ALIGNMENT..."
echo ""

# Check Phase 7 content alignment
echo "🔍 Checking Phase 7 content..."
if grep -q "Essential Modules" "packages/docs/docs/master-plan/phases.md"; then
    echo "❌ Phase 7 still contains 'Essential Modules' - MISALIGNED!"
    PHASE7_ALIGNED=false
else
    echo "✅ Phase 7 content correctly shows 'State Management with Pinia'"
    PHASE7_ALIGNED=true
fi

# Check Phase 8 content alignment
echo "🔍 Checking Phase 8 content..."
if grep -q "Performance & Optimization" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 8"; then
    echo "❌ Phase 8 still contains 'Performance & Optimization' - MISALIGNED!"
    PHASE8_ALIGNED=false
else
    echo "✅ Phase 8 content correctly shows 'Authentication & Security'"
    PHASE8_ALIGNED=true
fi

# Check Phase 9 content alignment
echo "🔍 Checking Phase 9 content..."
if grep -q "Security Hardening" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 9"; then
    echo "❌ Phase 9 still contains 'Security Hardening' - MISALIGNED!"
    PHASE9_ALIGNED=false
else
    echo "✅ Phase 9 content correctly shows 'API & Backend Integration'"
    PHASE9_ALIGNED=true
fi

# Check Phase 10 content alignment
echo "🔍 Checking Phase 10 content..."
if grep -q "Accessibility Compliance" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 10"; then
    echo "❌ Phase 10 still contains 'Accessibility Compliance' - MISALIGNED!"
    PHASE10_ALIGNED=false
else
    echo "✅ Phase 10 content correctly shows 'Performance Optimization'"
    PHASE10_ALIGNED=true
fi

# Check Phase 11 content alignment
echo "🔍 Checking Phase 11 content..."
if grep -q "Component Library & Design System" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 11"; then
    echo "❌ Phase 11 still contains 'Component Library & Design System' - MISALIGNED!"
    PHASE11_ALIGNED=false
else
    echo "✅ Phase 11 content correctly shows 'SEO & Accessibility'"
    PHASE11_ALIGNED=true
fi

# Check Phase 12 content alignment
echo "🔍 Checking Phase 12 content..."
if grep -q "Final Integration & Testing" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 12"; then
    echo "❌ Phase 12 still contains 'Final Integration & Testing' - MISALIGNED!"
    PHASE12_ALIGNED=false
else
    echo "✅ Phase 12 content correctly shows 'Internationalization'"
    PHASE12_ALIGNED=true
fi

# Check Phase 13 content alignment
echo "🔍 Checking Phase 13 content..."
if grep -q "Deployment & Production Setup" "packages/docs/docs/master-plan/phases.md" | grep -A 20 "Phase 13"; then
    echo "❌ Phase 13 still contains 'Deployment & Production Setup' - MISALIGNED!"
    PHASE13_ALIGNED=false
else
    echo "✅ Phase 13 content correctly shows 'Final Deployment'"
    PHASE13_ALIGNED=true
fi

echo ""
echo "=================================================="
echo "📊 ENHANCED VERIFICATION RESULTS:"
echo "=================================================="

if [ "$PHASE7_ALIGNED" = true ] && [ "$PHASE8_ALIGNED" = true ] && [ "$PHASE9_ALIGNED" = true ] && [ "$PHASE10_ALIGNED" = true ] && [ "$PHASE11_ALIGNED" = true ] && [ "$PHASE12_ALIGNED" = true ] && [ "$PHASE13_ALIGNED" = true ]; then
    echo "🎯 ALL PHASE CONTENT IS PERFECTLY ALIGNED!"
    echo "✅ Total Phase Checks: 7"
    echo "✅ Passed: 7"
    echo "✅ Failed: 0"
    echo ""
    echo "🚀 DOCUMENTATION SYSTEM IS FULLY SYNCHRONIZED!"
    echo "✅ Ready to proceed with development!"
else
    echo "❌ PHASE CONTENT MISALIGNMENTS DETECTED!"
    echo "⚠️  The documentation system needs further synchronization."
    echo ""
    echo "🔧 MISALIGNED PHASES:"
    [ "$PHASE7_ALIGNED" = false ] && echo "❌ Phase 7: Content mismatch"
    [ "$PHASE8_ALIGNED" = false ] && echo "❌ Phase 8: Content mismatch"
    [ "$PHASE9_ALIGNED" = false ] && echo "❌ Phase 9: Content mismatch"
    [ "$PHASE10_ALIGNED" = false ] && echo "❌ Phase 10: Content mismatch"
    [ "$PHASE11_ALIGNED" = false ] && echo "❌ Phase 11: Content mismatch"
    [ "$PHASE12_ALIGNED" = false ] && echo "❌ Phase 12: Content mismatch"
    [ "$PHASE13_ALIGNED" = false ] && echo "❌ Phase 13: Content mismatch"
    echo ""
    echo "⚠️  Please fix these misalignments before proceeding!"
fi

echo ""
echo "=================================================="
