package main

import (
	"log"

	"example.com/app/internal/server"
)

func main() {
	if err := server.Run(); err != nil {
		log.Fatal(err)
	}
}

