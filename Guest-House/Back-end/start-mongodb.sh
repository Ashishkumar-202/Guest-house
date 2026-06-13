#!/bin/zsh

mkdir -p "$HOME/data/db"
mongod --dbpath "$HOME/data/db"
