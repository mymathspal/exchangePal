#!/bin/bash

git add .

echo -e "\n Enter git commit message: \n"

read -r GIT_MESSAGE

git commit -m "$GIT_MESSAGE"

git push 

echo -e "\nChanges pushed to github\n"