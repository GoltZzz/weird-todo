package main

import (
	"fmt"
	"net/http"
)

func main() {
	server := http.Server{
		Addr:    ":3000",
		Handler: http.HandlerFunc(basicHandler),
	}
	err := server.ListenAndServe()
	if err != nil {
		fmt.Printf("Error listening to server: %v", err)
	}
}

func basicHandler(w http.ResponseWriter, r *http.Request) {
	if _, err := w.Write([]byte("Holaaaaaa")); err != nil {
		fmt.Printf("Basic Handler is tweaking\n %v", err)
	}
}
