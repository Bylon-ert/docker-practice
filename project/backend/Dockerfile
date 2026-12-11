# ---------- Этап 1: сборка ----------
FROM golang:1.22-alpine AS builder

WORKDIR /build

# Сначала только файлы зависимостей. Этот слой кэшируется:
# пока go.mod/go.sum не менялись, модули повторно не скачиваются
COPY go.mod go.sum ./
RUN go mod download

# Теперь исходники. Менять код можно сколько угодно, слой выше останется в кэше
COPY . .

# CGO_ENABLED=0 даёт статический бинарник без зависимости от glibc,
# а -ldflags="-s -w" убирает отладочную информацию (бинарник меньше)
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /out/app ./main.go

# ---------- Этап 2: исполнение ----------
# distroless/static: нет shell и пакетного менеджера, поверхность атаки минимальна.
# Вариант nonroot запускает процесс не от root.
FROM gcr.io/distroless/static-debian12:nonroot

WORKDIR /app

# Берём из первого этапа только готовый бинарник
COPY --from=builder /out/app /app/app

# EXPOSE только документирует порт; пробрасывает его Compose (ports)
EXPOSE 8080

# ENTRYPOINT фиксирует, что запускать; аргументы можно передать через CMD
ENTRYPOINT ["/app/app"]