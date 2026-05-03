# Test the LearnVerse API

Write-Host "Testing LearnVerse API endpoints..."

# Test root endpoint
Write-Host "Testing root endpoint..."
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000" -UseBasicParsing
    Write-Host "OK Root endpoint working (serving frontend)"
} catch {
    Write-Host "ERROR Root endpoint failed: $($_.Exception.Message)"
}

# Test API endpoints
Write-Host "Testing API endpoints..."

# Test problems endpoint
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/problems" -UseBasicParsing
    Write-Host "OK Problems API working"
} catch {
    Write-Host "ERROR Problems API failed: $($_.Exception.Message)"
}

# Test auth endpoint (should return error without auth)
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/users/profile" -UseBasicParsing
    Write-Host "INFO Profile API returned: $($response.StatusCode)"
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "OK Auth protection working (401 Unauthorized)"
    } else {
        Write-Host "ERROR Profile API unexpected error: $($_.Exception.Message)"
    }
}

Write-Host "API testing complete!"