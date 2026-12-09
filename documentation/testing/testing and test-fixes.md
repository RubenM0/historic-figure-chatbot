# How was our testing performed

For testing it was decided, while doing development, that we would think of tests along the way and put them down into a test table, and we would test these when the chatbot was in a testable state. For tests that did not meet expected outcomes, the problems were investigated and worked upon, then the same test would be run again.  

We tested non-functional requirements by testing all aspects of the UI, which led to finding a few parts that did not meet our expected outcomes. This allowed us to investigate these problems and correct what caused unexpected outcomes if possible. 

We did stress testing to see how well a user intentionally trying to break the app would go. We found that some responses could've included a bit more information e.g. the response asking about Caesar's love life should specify that he had a different kind of love for his 3 wives compare to Cleopatra. We also found that some obvious keywords e.g. wars were sending a "I do not understand" response when "war" would still pass. This involved simply adding more specific keywords and slightly tweaking the fuzzy search variables to be more lenient on the user.

We also had one person testing on the frontend trying to break anything and we had the same on the backend.


# Test Fixes - link back to spreadsheet

So after testing we found some test had outcomes in which were not expected. So we decided on investigating them and decided if improvements are needed.


### Test No. 2 and 3 

Before 


