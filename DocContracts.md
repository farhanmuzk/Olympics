# Dokumentasi Integrasi Smart Contract - Competition Platform

## Overview
Platform ini terdiri dari 3 kontrak utama yang memungkinkan pengguna untuk berpartisipasi dalam kompetisi prediksi harga kripto:

1. **MockUSDC** - Token ERC20 untuk pembayaran
2. **PvP Competition** - Kompetisi 1 vs 1
3. **Multiple Competition** - Kompetisi multi-player

## 1. MockUSDC Contract

### Fungsi yang Tersedia:

#### Read Functions
- `name()` - Mendapatkan nama token
- `symbol()` - Mendapatkan simbol token
- `decimals()` - Mendapatkan jumlah desimal
- `totalSupply()` - Total supply token
- `balanceOf(address)` - Saldo token user
- `allowance(owner, spender)` - Jumlah token yang diizinkan untuk digunakan

#### Write Functions
- `transfer(to, amount)` - Transfer token ke address lain
- `approve(spender, amount)` - Memberikan izin spending ke address lain
- `mint(to, amount)` - Mint token baru (untuk testing)
- `burn(amount)` - Burn token

### Contoh Penggunaan:
```javascript
const mockUSDC = useMockUSDC(CONTRACTS.PVP_MATCH.MOCK_USDC);

// Mint token untuk testing
mockUSDC.mint("0x123...", "1000");

// Approve competition contract untuk menggunakan token
mockUSDC.approve(CONTRACTS.PVP_MATCH.COMPETITION, "100");

// Transfer token
mockUSDC.transfer("0x456...", "50");
```

## 2. PvP Competition Contract

### Fitur Utama:
- Kompetisi 1 vs 1 antara creator dan opponent
- Prediksi performa 2 token crypto yang berbeda
- Winner ditentukan berdasarkan performa token yang dipilih

### Read Functions:
- `competitionCounter()` - Total jumlah kompetisi
- `platformFee()` - Fee platform dalam basis points
- `treasury()` - Address treasury platform
- `competitions(id)` - Data kompetisi berdasarkan ID
- `isPriceFeedStale(token)` - Cek apakah price feed masih valid

### Write Functions:
- `createCompetition(tokenA, duration, creatorPosition, amount)` - Membuat kompetisi baru
- `joinCompetition(competitionId, tokenB, opponentPosition)` - Join kompetisi sebagai opponent
- `cancelCompetition(competitionId)` - Cancel kompetisi (hanya creator)
- `resolveCompetition(competitionId)` - Resolve kompetisi dan tentukan winner
- `setPriceFeed(token, priceFeed)` - Set price feed untuk token (admin only)
- `removePriceFeed(token)` - Remove price feed (admin only)

### Data Structure:
```typescript
interface PvPCompetition {
  params: {
    creator: Address;          // Pembuat kompetisi
    opponent: Address;         // Lawan (kosong saat dibuat)
    tokenA: string;           // Token yang dipilih creator
    tokenB: string;           // Token yang dipilih opponent
    betAmount: bigint;        // Jumlah taruhan
    duration: bigint;         // Durasi kompetisi (detik)
    creatorPosition: boolean; // Posisi creator (true=bullish, false=bearish)
    opponentPosition: boolean;// Posisi opponent
  };
  createdAt: bigint;         // Timestamp pembuatan
  endTime: bigint;           // Timestamp berakhir
  startPriceA: bigint;       // Harga awal token A
  startPriceB: bigint;       // Harga awal token B
  endPriceA: bigint;         // Harga akhir token A
  endPriceB: bigint;         // Harga akhir token B
  winner: Address;           // Pemenang
  status: number;            // Status kompetisi
}
```

### Contoh Penggunaan:
```javascript
const pvpCompetition = usePvPCompetition();

// 1. Buat kompetisi baru
pvpCompetition.createCompetition(
  "BTC",           // tokenA
  3600,            // duration (1 jam)
  true,            // creatorPosition (bullish)
  "100"            // amount (100 USDC)
);

// 2. Join kompetisi sebagai opponent
pvpCompetition.joinCompetition(
  1,               // competitionId
  "ETH",           // tokenB
  false            // opponentPosition (bearish)
);

// 3. Resolve kompetisi setelah selesai
pvpCompetition.resolveCompetition(1);

// 4. Get data kompetisi
const competition = pvpCompetition.getCompetition(1);
```

## 3. Multiple Competition Contract

### Fitur Utama:
- Kompetisi multi-player (2-255 pemain)
- Semua pemain bertaruh pada token yang sama
- Winner adalah yang prediksinya paling akurat

### Read Functions:
- `competitionCounter()` - Total jumlah kompetisi
- `platformFee()` - Fee platform
- `treasury()` - Address treasury
- `competitions(id)` - Data kompetisi berdasarkan ID

### Write Functions:
- `createCompetition(duration, amount, maxPlayers, token, position)` - Membuat kompetisi
- `joinCompetition(competitionId, token, position)` - Join kompetisi
- `cancelCompetition(competitionId)` - Cancel kompetisi
- `resolveCompetition(competitionId)` - Resolve kompetisi

### Data Structure:
```typescript
interface MultipleCompetition {
  creator: Address;          // Pembuat kompetisi
  betAmount: bigint;         // Jumlah taruhan per pemain
  duration: bigint;          // Durasi kompetisi
  createdAt: bigint;         // Timestamp pembuatan
  endTime: bigint;           // Timestamp berakhir
  maxPlayers: number;        // Maksimal pemain
  currentPlayers: number;    // Jumlah pemain saat ini
  status: number;            // Status kompetisi
  winner: Address;           // Pemenang
  totalPot: bigint;          // Total hadiah
}
```

### Contoh Penggunaan:
```javascript
const multipleCompetition = useMultipleCompetition();

// 1. Buat kompetisi multi-player
multipleCompetition.createCompetition(
  7200,            // duration (2 jam)
  "50",            // amount per player
  10,              // maxPlayers
  "BTC",           // token
  true             // position (bullish)
);

// 2. Join kompetisi
multipleCompetition.joinCompetition(
  1,               // competitionId
  "BTC",           // token (harus sama)
  false            // position (bearish)
);
```

## Status Kompetisi

```typescript
enum CompetitionStatus {
  Created = 0,     // Baru dibuat, menunggu pemain
  Active = 1,      // Sedang berlangsung
  Finished = 2,    // Selesai, sudah ada winner
  Cancelled = 3    // Dibatalkan
}
```

## Utility Functions

### Format & Parse Token Amount
```javascript
// Format bigint ke string readable
const formatted = formatTokenAmount(balance); // "100.5"

// Parse string ke bigint
const parsed = parseTokenAmount("100.5");

// Get status text
const statusText = getStatusText(competition.status); // "Active"
```

## Flow Penggunaan Aplikasi

### 1. Setup Awal
```javascript
// 1. Mint USDC untuk testing
const mockUSDC = useMockUSDC(CONTRACTS.PVP_MATCH.MOCK_USDC);
mockUSDC.mint(userAddress, "1000");

// 2. Approve competition contract
mockUSDC.approve(CONTRACTS.PVP_MATCH.COMPETITION, "1000");
```

### 2. PvP Competition Flow
```javascript
// Creator membuat kompetisi
pvpCompetition.createCompetition("BTC", 3600, true, "100");

// Opponent join kompetisi
pvpCompetition.joinCompetition(1, "ETH", false);

// Setelah durasi selesai, resolve kompetisi
pvpCompetition.resolveCompetition(1);
```

### 3. Multiple Competition Flow
```javascript
// Creator membuat kompetisi
multipleCompetition.createCompetition(3600, "50", 5, "BTC", true);

// Pemain lain join
multipleCompetition.joinCompetition(1, "BTC", false);
multipleCompetition.joinCompetition(1, "BTC", true);

// Resolve setelah selesai
multipleCompetition.resolveCompetition(1);
```

## Fitur yang Bisa Dibangun

### 1. **Competition Dashboard**
- List semua kompetisi aktif
- Filter berdasarkan status, token, dll
- Join kompetisi langsung dari dashboard

### 2. **User Portfolio**
- History kompetisi user
- Statistik win/lose ratio
- Total earnings

### 3. **Real-time Updates**
- Live price updates
- Competition countdown
- Automatic resolution notification

### 4. **Analytics**
- Performance tracking berbagai token
- Popular prediction trends
- Platform statistics

### 5. **Advanced Features**
- Leaderboard sistem
- Achievement badges
- Referral rewards
- Social features (comments, likes)

## Considerations

### 1. **Gas Optimization**
- Batch operations untuk multiple actions
- Use view functions untuk read data
- Optimize transaction timing

### 2. **Error Handling**
- Handle transaction failures
- Validate user inputs
- Check allowances before transactions

### 3. **Security**
- Validate competition parameters
- Check competition status before actions
- Handle price feed staleness

### 4. **User Experience**
- Loading states untuk transactions
- Clear status messages
- Transaction confirmation flows

## Kesimpulan

Kontrak ini menyediakan foundation yang solid untuk membangun platform kompetisi prediksi kripto yang lengkap. Dengan kombinasi PvP dan multiple competition modes, platform bisa menarik berbagai tipe user dengan preferensi berbeda.

Key advantages:
- ✅ Flexible competition formats
- ✅ Secure smart contract architecture
- ✅ Built-in fee mechanism
- ✅ Price feed integration
- ✅ Comprehensive hooks untuk integration

Platform ini bisa menjadi DeFi gaming yang menarik dengan fokus pada skill prediksi pasar kripto.
