package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/go-chi/chi/middleware"
	"github.com/go-chi/chi/v5"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func main() {
	if err := godotenv.Load("../../.env"); err != nil {
		fmt.Println("No Env file found")
	}

	db := initDB()
	router := initRouter(db)

	server := http.Server{
		Addr:    ":3000",
		Handler: router,
	}

	err := server.ListenAndServe()
	if err != nil {
		fmt.Printf("Error listening to server: %v", err)
	}
}

func initDB() *gorm.DB {
	dbURL := os.Getenv("DATABASE_URL")
	db, err := gorm.Open(postgres.Open(dbURL), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to database: %v\n", err)
	}

	// Auto Migrations - comment after saving
	// if err := db.AutoMigrate(&model.Todo{}); err != nil {
	// 	log.Fatalf("Failed to migrate database: %v\n", err)
	// }
	return db
}

func initRouter(_ *gorm.DB) http.Handler {
	r := chi.NewRouter()
	r.Use(middleware.Logger)
	return r
}
