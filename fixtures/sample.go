package main

import "fmt"

type Theme struct {
	Name    string
	Version int
}

func main() {
	t := Theme{Name: "DarkLight", Version: 1}
	fmt.Printf("%s v%d\n", t.Name, t.Version)
}
