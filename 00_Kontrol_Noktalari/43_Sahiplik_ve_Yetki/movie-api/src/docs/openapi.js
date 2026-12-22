export const openApiDocument = {
  "openapi": "3.1.0",
  "info": {
    "title": "Movie API",
    "version": "1.0.0"
  },
  "servers": [
    {
      "url": "/"
    }
  ],
  "paths": {
    "/movies": {
      "get": {
        "summary": "Filmleri listeler",
        "responses": {
          "200": {
            "description": "Film listesi başarıyla getirildi.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieListResponse"
                }
              }
            }
          },
          "400": {
            "description": "Geçersiz filtre.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "429": {
            "description": "İstek sınırı aşıldı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Beklenmeyen sunucu hatası.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        },
        "parameters": [
          {
            "in": "query",
            "name": "page",
            "schema": {
              "type": "integer",
              "minimum": 1,
              "default": 1
            },
            "description": "Sayfa numarası. Eksik veya geçersizse 1 kullanılır."
          },
          {
            "in": "query",
            "name": "limit",
            "schema": {
              "type": "integer",
              "minimum": 1,
              "maximum": 50,
              "default": 10
            },
            "description": "Sayfadaki film sayısı. Eksik veya geçersizse 10; 50’den büyükse 50 kullanılır."
          },
          {
            "in": "query",
            "name": "year",
            "schema": {
              "type": "integer",
              "minimum": 1888
            },
            "description": "Filmin gösterim yılına göre filtreler."
          },
          {
            "in": "query",
            "name": "minVoteAverage",
            "schema": {
              "type": "number",
              "minimum": 0,
              "maximum": 10
            },
            "description": "Puanı bu değere eşit veya daha yüksek filmleri getirir."
          },
          {
            "in": "query",
            "name": "q",
            "schema": {
              "type": "string",
              "minLength": 1,
              "maxLength": 50
            },
            "description": "Başlıkta metin arar. Baş ve sondaki boşluklar çıkarılır; büyük/küçük harf ayrımı yapılmaz."
          }
        ]
      },
      "post": {
        "summary": "Yeni film oluşturur",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "title"
                ],
                "additionalProperties": false,
                "properties": {
                  "title": {
                    "type": "string",
                    "pattern": "\\S",
                    "example": "Dune"
                  },
                  "releaseYear": {
                    "type": "integer",
                    "minimum": 1888,
                    "example": 2021
                  },
                  "voteAverage": {
                    "type": "number",
                    "minimum": 0,
                    "maximum": 10,
                    "example": 8.3
                  }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Film oluşturuldu.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Request Body geçersiz.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "413": {
            "description": "İstek gövdesi boyut sınırını aşıyor.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "429": {
            "description": "İstek sınırı aşıldı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Beklenmeyen sunucu hatası.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            "description": "Geçerli bir JWT erişim çerezi gerekli."
          },
          "409": {
            "description": "Aynı ad ve sayısal yılla başka bir film kaydı var."
          }
        },
        "security": [
          {
            "accessCookie": []
          }
        ]
      }
    },
    "/movies/{movieId}": {
      "parameters": [
        {
          "in": "path",
          "name": "movieId",
          "required": true,
          "schema": {
            "type": "string",
            "pattern": "^[a-fA-F0-9]{24}$"
          },
          "description": "Filmin 24 onaltılık karakterden oluşan _id değeri"
        }
      ],
      "get": {
        "summary": "Tek filmi getirir",
        "responses": {
          "200": {
            "description": "Film getirildi.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Film _id değeri geçersiz.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            "description": "Film bulunamadı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "429": {
            "description": "İstek sınırı aşıldı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Beklenmeyen sunucu hatası.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          }
        }
      },
      "patch": {
        "summary": "Filmin gönderilen alanlarını günceller",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "minProperties": 1,
                "additionalProperties": false,
                "properties": {
                  "title": {
                    "type": "string",
                    "pattern": "\\S"
                  },
                  "releaseYear": {
                    "type": "integer",
                    "minimum": 1888
                  },
                  "voteAverage": {
                    "type": "number",
                    "minimum": 0,
                    "maximum": 10
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Film güncellendi.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Film _id değeri veya istek gövdesi geçersiz.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            "description": "Bu kullanıcıya ait film kaydı bulunamadı."
          },
          "413": {
            "description": "İstek gövdesi boyut sınırını aşıyor.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "429": {
            "description": "İstek sınırı aşıldı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Beklenmeyen sunucu hatası.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            "description": "Geçerli bir JWT erişim çerezi gerekli."
          },
          "409": {
            "description": "Aynı ad ve sayısal yılla başka bir film kaydı var."
          }
        },
        "security": [
          {
            "accessCookie": []
          }
        ]
      },
      "delete": {
        "summary": "Filmi siler ve silinen filmi döndürür",
        "responses": {
          "200": {
            "description": "Film silindi.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/MovieResponse"
                }
              }
            }
          },
          "400": {
            "description": "Film _id değeri geçersiz.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "404": {
            "description": "Bu kullanıcıya ait film kaydı bulunamadı."
          },
          "429": {
            "description": "İstek sınırı aşıldı.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "500": {
            "description": "Beklenmeyen sunucu hatası.",
            "content": {
              "application/json": {
                "schema": {
                  "$ref": "#/components/schemas/ErrorResponse"
                }
              }
            }
          },
          "401": {
            "description": "Geçerli bir JWT erişim çerezi gerekli."
          }
        },
        "security": [
          {
            "accessCookie": []
          }
        ]
      }
    }
  },
  "components": {
    "schemas": {
      "Movie": {
        "type": "object",
        "properties": {
          "_id": {
            "type": "string",
            "pattern": "^[a-fA-F0-9]{24}$"
          },
          "title": {
            "type": "string"
          },
          "releaseYear": {
            "type": "integer"
          },
          "voteAverage": {
            "type": "number"
          }
        }
      },
      "MovieListResponse": {
        "type": "object",
        "required": [
          "message",
          "data",
          "meta"
        ],
        "properties": {
          "message": {
            "type": "string"
          },
          "data": {
            "type": "array",
            "items": {
              "$ref": "#/components/schemas/Movie"
            }
          },
          "meta": {
            "type": "object",
            "required": [
              "page",
              "limit",
              "totalItems",
              "totalPages",
              "hasNext",
              "hasPrevious"
            ],
            "properties": {
              "page": {
                "type": "integer"
              },
              "limit": {
                "type": "integer"
              },
              "totalItems": {
                "type": "integer"
              },
              "totalPages": {
                "type": "integer"
              },
              "hasNext": {
                "type": "boolean"
              },
              "hasPrevious": {
                "type": "boolean"
              }
            }
          }
        }
      },
      "MovieResponse": {
        "type": "object",
        "required": [
          "message",
          "data"
        ],
        "properties": {
          "message": {
            "type": "string"
          },
          "data": {
            "$ref": "#/components/schemas/Movie"
          }
        }
      },
      "ErrorResponse": {
        "type": "object",
        "required": [
          "message"
        ],
        "properties": {
          "message": {
            "type": "string"
          },
          "errors": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        }
      }
    },
    "securitySchemes": {
      "accessCookie": {
        "type": "apiKey",
        "in": "cookie",
        "name": "accessToken"
      }
    }
  }
};
