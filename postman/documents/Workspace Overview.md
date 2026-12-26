# Ohara Workspace Overview

## Purpose

This workspace is used to build and test the OHARA campus social API: a backend where university students register, log in, browse universities, and share posts in a campus feed. It holds the requests, expected-success and expected-failure test scenarios, and environment settings needed to exercise the API.

## Contents

### Collections

- **OHARA APIs Success** - Happy-path requests that should return successful responses. Folders:
    - Auth: Register, Login, Protected, Logout
        
    - University: All University, Single University
        
    - Post: Create Post, Campus Feed, Single Post, Edit Post, Delete Post, Category Post
        
- **OHARA APIs Failure** - Negative-test counterpart (requests suffixed "F") with invalid or unauthorized input to verify error handling. Same Auth, University and Post folders, plus an extra Create Post variant.
    

### Environment

- **Local** - Variables `baseUrl` (API host, e.g. a local server) and `universityId` (used for university-specific requests). Set these values before sending requests.
    

## Getting started

1. Select the **Local** environment and fill in `baseUrl` and `universityId`.
    
2. Run Auth > Register and Login in "OHARA APIs Success" first, then Protected, posts and university requests.
    
3. Run the "OHARA APIs Failure" collection to confirm the API rejects bad requests correctly.
    
4. Use the collection runner to execute either collection end to end.