// Package model is for defining models or tables on the database
package model

import "gorm.io/gorm"

type Todo struct {
	gorm.Model
	Title     string `gorm:"not null"`
	Completed bool   `gorm:"default:false"`
	UserID    uint   `gorm:"not null"`
}
