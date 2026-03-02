FROM golang:1.23-alpine

WORKDIR /app

COPY go.mod ./
RUN go mod download

# Air (ホットリロード) をインストール
RUN go install github.com/air-verse/air@latest
ENV PATH="/go/bin:${PATH}"

COPY . .

EXPOSE 8080

CMD ["air", "-c", ".air.toml"]

