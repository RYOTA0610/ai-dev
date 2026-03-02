package server

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

type Server struct {
	mux *http.ServeMux
}

type helloResponse struct {
	Message string `json:"message"`
}

// NewServer は将来的に依存（DB クライアントなど）を受け取る拡張ポイントです。
func NewServer() *Server {
	mux := http.NewServeMux()
	s := &Server{mux: mux}
	mux.HandleFunc("/hello", s.helloHandler)
	return s
}

func Run() error {
	srv := NewServer()

	addr := ":" + getPort()
	fmt.Printf("Go API listening on %s\n", addr)

	return http.ListenAndServe(addr, srv.mux)
}

func (s *Server) helloHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	if r.Method == http.MethodOptions {
		w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		w.WriteHeader(http.StatusNoContent)
		return
	}

	w.Header().Set("Content-Type", "application/json")

	res := helloResponse{Message: "hello"}

	if err := json.NewEncoder(w).Encode(res); err != nil {
		http.Error(w, "failed to encode response", http.StatusInternalServerError)
		return
	}
}

func getPort() string {
	if port, ok := os.LookupEnv("PORT"); ok && port != "" {
		return port
	}
	return "8080"
}

