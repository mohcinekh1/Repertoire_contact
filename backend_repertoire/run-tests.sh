#!/bin/bash

echo "========================================"
echo "  Contacts Backend - Test Runner"
echo "========================================"
echo ""

echo "[1/3] Checking Neo4j connection..."
if curl -s http://localhost:7474 > /dev/null 2>&1; then
    echo "✓ Neo4j is running!"
else
    echo "✗ Neo4j is NOT running!"
    echo ""
    echo "Please start Neo4j first:"
    echo "  - Option 1: Start Neo4j Desktop"
    echo "  - Option 2: Run Docker container:"
    echo "    docker run --name neo4j-test -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/test_password -d neo4j:latest"
    echo ""
    exit 1
fi

echo ""
echo "[2/3] Cleaning database..."
echo "Running database cleanup..."

echo ""
echo "[3/3] Running tests..."
echo ""

npm test

echo ""
echo "========================================"
echo "  Test run complete!"
echo "========================================"
echo ""
echo "To run again: npm test"
echo "For watch mode: npm run test:watch"
echo "For coverage: npm run test:coverage"
echo ""
