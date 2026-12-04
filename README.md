# Projektuppgift | Fullstack-utveckling med ramverk DT193G

## Företaget Ciclicom - REST-webbtjänst 
Webbtjänsten är skapad genom backend-ramverket [NestJS](https://nestjs.com/), ORM-verktyget [Prisma](https://www.prisma.io/) och databashanteraren PostgreSQL i [Supabase](https://supabase.com/).
API:et är publicerat via hosten [Render](https://render.com/).

Webbtjänsten skapades med syfte att hantera lagersaldo, cykelprodukter, kategorier och användare (anställda) för företaget Ciclicom. Funktionalitet för CRUD har implementerats för cykelprodukterna, kategorier, användare samt inloggning via JWT-token i `HttpOnly`-cookie samt auktorisering av rollerna Admin, Lager och Kontor.

En seedningsfil skapades `prisma.seed.ts` för att initialt lägga till cykelprodukter, kategorier och användare i databasen.

### Översikt av webbtjänstens struktur
Logiken i webbtjänsten delades upp i fyra olika moduler under mappen `src/`. 

- **Autentisering (`src/auth/`):** 
  - **Controller & Servicen (`auth.controller.ts` & `auth.service.ts`):** Hanterar inloggning, utloggning, sessionshantering med JWT och hämtning av den inloggade användarprofilen.  
  - **Guards (`auth.guard.ts` & `role.guard.ts`):** Authguard hanterar autentisering genom att se över om JWT-token är giltig och finns medskickad i anrop efter lyckad inloggning. Roleguard hanterar auktorisering av rollerna Admin, Lager och Kontor. Där Admin har tillgång till alla routes medan Lager och Kontor inte kan administrera användare eller ta bort befintliga cykelprodukter. De kan däremot uppdatera lagersaldot på produkterna.
- **Cykelprodukter (`src/cycling-products/`):**
  - **Module, Controller & Servicen ():** Sköter CRUD-funktionaliteten och logiken för cykelprodukterna via Prisma samt ger felmeddelanden.
- **Categories (`src/categories/`):**
  - **Module, Controller & Servicen ():** Kategorierna som cykelprodukterna kopplas till, där produkterna och kategorierna har en relation i databasen. 
- **DTO-filer:** Scheman över fält och typer som finns för varje resurs. Genom NestJS `class-validator` och `class-transform` valideras inkommande data i bodyn och genererar felmeddelanden för ogiltiga värden, exempelvis tomma värden i inputs. Update-DTO ärver från Create-DTO genom PartialType. Däremot valdes det att ha lösenordet som valfritt vid uppdatering av en användare, därför användes OmitType där i stället för PartialType.  

### Publicerad länk
Liveversion av API:et finns tillgänglig på: https://ciclicom.onrender.com/    
**OBS:** Render-hosten och webbtjänsten går ned i viloläge efter 15 minuters inaktivitet, eftersom det är en gratisversion jag använder. Detta innebär att det första anropet kan ta lite tid, ca 1 min, innan servern vaknar till liv. 

## Installation och körning via localhost
Klona ner repot 
```
git clone https://github.com/filipbergander/ciclicom.git
```  
 Installera NPM-paket: 
 ```
 npm install
 ```  

Skapa en ``.env``-fil i projektets rotkatalog med:
```
DATABASE_URL="postgresql://postgres.[DITT_PROJEKT]:[DITT_LÖSENORD]@aws-0-eu-north-1.pooler.supabase.com:6543/postgres?pgbouncer=true"  

DIRECT_URL="postgresql://postgres.[DITT_PROJEKT]:[DITT_LÖSENORD]@aws-0-eu-north-1.pooler.supabase.com:5432/postgres"

JWT_SECRET="DIN_HEMLIGA_NYCKEL"
JWT_EXPIRESIN=ANTAL_TIMMAR
FRONTEND_URL="DIN_FRONTEND_WEBBPLATS_URL"
```
*En `.env.sample`-fil skapades även i källkoden för att demonstrera anslutningssträngarna, vilka du sedan hittar under ditt egna Supabase-konto. Kopiera filen och byt namn till `.env` och utgå från den.*

Lägg till Prisma-klienten och synkronisera sedan med databasmodellen:
```
npx prisma generate
npx prisma migrate deploy
```

Starta den lokala utvecklingsservern:
```
npm run start:dev
```  

### Databasschema
Databasmodellerna finns i `prisma/schema.prisma`.  
**Användare (user):**
| Fält          | Typ     | Beskrivning |
|---------------|----------|-------------|
| id           | String (UUID) | Automatiskt genererat ID (PK) |
| name      | String   | Användarens namn |
| email      | String   | Unik e-postadress |
| password_hash      | String   | Hashat lösenord |
| role      | Role (Enum)   | Användarens roll (Admin, Lager eller Kontor Default: Lager) |
| created_at      | DateTime   | Tid och datumet när användaren skapades |
| updated_at      | DateTime   | Tid och datumet när användaren uppdaterades |

**Cykelprodukter (CyclingProduct):**
| Fält          | Typ     | Beskrivning |
|---------------|----------|-------------|
| id           | Int | Automatiskt genererat ID (PK) |
| articleNumber      | String   | Artikelnumret, unikt för varje produkt |
| name      | String   | Namn på cykelprodukten |
| description      | String   | Beskrivning av cykelprodukten |
| stock      | Int   | Antal av cykelprodukten i lager |
| price      | Decimal   | Pris för cykelprodukten |
| storageLocation      | String   | Plats för lagring av cykelprodukten |
| supplier      | String   | Leverantör |
| storageLocation      | String   | Plats för lagring av cykelprodukten |
| categoryId      | Int   | Kopplingen till kategori (FK) |
| updatedById      | String   | Kopplingen till användaren som senast uppdaterade cykelprodukten (FK) |
| created_at      | DateTime   | Tid och datumet när cykelprodukten skapades |
| updated_at      | DateTime   | Tid och datumet när cykelprodukten uppdaterades |

**Kategori (Category):**
| Fält          | Typ     | Beskrivning |
|---------------|----------|-------------|
| id           | Int | Automatiskt genererat ID (PK) |
| name      | String   | Namn på kategorin, unikt|
| created_at      | DateTime   | Tid och datumet när kategorin skapades |
| updated_at      | DateTime   | Tid och datumet när kategorin uppdaterades |


### Routes
Alla API-routes förutom inloggning och utloggning kräver en giltig JWT-token lagrad i cookies.
| Metod | Ändpunkt              | Behörighet | Beskrivning                                      |
|-------|------------------------|------------|--------------------------------------------------|
| POST | /auth/login    | Öppen  | Loggar in användare och lagrar JWT-token i cookies    |
| POST | /auth/logout    | Öppen  | Rensar Http-only cookiesen vid utloggning    |
| GET | /auth/profile       | Inloggad  | Information om den inloggade användaren    |
| GET | /users    | Admin  | Hämtar alla användare    |
| GET | /users/:id       | Admin  |Hämtar en specifik användare via id    |
| POST | /users    | Admin  |Skapar en ny användare    |
| PUT | /users/:id    | Admin  |Uppdaterar en befintlig användare via id    |
| DELETE | /users/:id       | Admin  |Raderar en användare via id    |
| GET | /cycling-products    | Inloggad  |Hämtar alla lagrade cykelprodukter    |
| GET | /cycling-products/:id       | Inloggad  |Hämtar en specifik cykelprodukt via id    |
| POST | /cycling-products    | Inloggad  |Skapar en ny cykelprodukt    |
| PUT | /cycling-products/:id    | Inloggad  |Uppdaterar en befintlig cykelprodukt via id    |
| DELETE | /cycling-products/:id       | Admin  |Raderar en cykelprodukt via id    |
| GET | /categories   | Inloggad  |Hämtar alla kategorier    |
| POST | /categories       | Inloggad  |Skapar en ny kategori    |
| PUT | /categories/:id    | Inloggad  |Uppdaterar en kategori via id    |
| DELETE | /categories/:id    | Admin  |Raderar en kategori via id    |  

  
För att logga in via `POST /auth/login` skickas en JSON-body, t.ex:
```json
{
  "email": "Lisa.admin@ciclicom.se",
  "password": "password123"
}
```

För att skapa en cykelprodukt via `POST /cycling-products` skickas en JSON-body, t.ex:
```json
{
  "name": "Shimano Ultegra R8000 Bakväxel",
  "description": "Kvalitativ bakväxel som klarar allt!",
  "stock": 10,
  "price": 4999.99,
  "storageLocation": "RES-02",
  "supplier": "Shimano Sverige",
  "categoryId": 1
}
```