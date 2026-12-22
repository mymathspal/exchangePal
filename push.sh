#!/bin/bash

# add changes 
git add .

# prompt user for the git message
echo -e "\n Enter git commit message: \n"

# store message is GIT_MESSAGE variable
read -r GIT_MESSAGE

# commit changes with the message
git commit -m "$GIT_MESSAGE"

# push the repo
git push 

echo -e "\nChanges pushed to github\n"