import { BaitProductType, Carrier, TelcelProductType } from "@/types/Carriers";

export type ProductDetails = {
    amount: number;
    durationInHours?: number;
    durationInDays: number;
    unlimitedFreeData: boolean;
    freeDataInMB?: number;
    freeDataInGB: number;
    extraDetails: string;
};

type ProductTypesAndDetails =
    | Record<TelcelProductType, Record<number, ProductDetails>>
    | Record<BaitProductType, Record<number, ProductDetails>>
    | Record<"SALDO", Record<number, ProductDetails>>;

const TELCEL_CALLS = "SMS y minutos ilimitados (MEX, USA y CAN)";
const TELCEL_SOCIAL = "Facebook, Messenger, X, Instagram, Snapchat y WhatsApp ilimitados";
const TELCEL_CLARO = "500 MB para Claro Música";

const TELCEL_PRODUCTS: ProductTypesAndDetails = {
    [TelcelProductType.SALDO]: {
        10: {
            amount: 10,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInGB: 0,
            extraDetails: "200 MB para WhatsApp",
        },
        20: {
            amount: 20,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 100,
            freeDataInGB: 0,
            extraDetails: "200 MB para Facebook, Messenger y X • WhatsApp ilimitado",
        },
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 120,
            freeDataInGB: 0,
            extraDetails: "300 MB para Facebook, Messenger y X • WhatsApp ilimitado",
        },
        50: {
            amount: 50,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInMB: 400,
            freeDataInGB: 0,
            extraDetails:
                "750 MB para Facebook, Messenger, X, Instagram y Snapchat • WhatsApp ilimitado",
        },
        80: {
            amount: 80,
            durationInDays: 13,
            unlimitedFreeData: false,
            freeDataInMB: 500,
            freeDataInGB: 0,
            extraDetails:
                "1 GB para Facebook, Messenger, X, Instagram y Snapchat • WhatsApp ilimitado",
        },
        100: {
            amount: 100,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 1.3,
            extraDetails: TELCEL_SOCIAL,
        },
        150: {
            amount: 150,
            durationInDays: 26,
            unlimitedFreeData: false,
            freeDataInGB: 2,
            extraDetails: TELCEL_SOCIAL,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 3,
            extraDetails: TELCEL_SOCIAL,
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 4,
            extraDetails: TELCEL_SOCIAL,
        },
        500: {
            amount: 500,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 6,
            extraDetails: TELCEL_SOCIAL,
        },
    },
    [TelcelProductType.PAQUETE]: {
        10: {
            amount: 10,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 50,
            freeDataInGB: 0,
            extraDetails: `${TELCEL_CALLS} • WhatsApp ilimitado`,
        },
        20: {
            amount: 20,
            durationInDays: 2,
            unlimitedFreeData: false,
            freeDataInMB: 100,
            freeDataInGB: 0,
            extraDetails: `${TELCEL_CALLS} • 200 MB para Facebook, Messenger y X • WhatsApp ilimitado`,
        },
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 160,
            freeDataInGB: 0,
            extraDetails: `${TELCEL_CALLS} • 300 MB para Facebook, Messenger y X • WhatsApp ilimitado`,
        },
        // ⚠️ La API dice 400 MB / 750 MB (obsoleto). Usé 500 MB / 1 GB, que es lo que ya tenías
        // y lo confirma la tabla oficial de límites en Canadá de Telcel.
        50: {
            amount: 50,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInMB: 500,
            freeDataInGB: 0,
            extraDetails: `${TELCEL_CALLS} • 1 GB para Facebook, Messenger, X, Instagram y Snapchat • WhatsApp ilimitado`,
        },
        // ⚠️ La API dice 500 MB / 1 GB (obsoleto). Usé 800 MB / 1.5 GB (tabla oficial de Canadá).
        80: {
            amount: 80,
            durationInDays: 13,
            unlimitedFreeData: false,
            freeDataInMB: 800,
            freeDataInGB: 0,
            extraDetails: `${TELCEL_CALLS} • 1.5 GB para Facebook, Messenger, X, Instagram y Snapchat • WhatsApp ilimitado`,
        },
        100: {
            amount: 100,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • Amazon Prime Básico`,
        },
        150: {
            amount: 150,
            durationInDays: 25,
            unlimitedFreeData: false,
            freeDataInGB: 2.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 3.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
        // ⚠️ La API y tu archivo dicen 3.5 GB / 30 días / Prime Básico. Telcel indica que el $270 equivale
        // a la oferta del $150 más Amazon Prime completo (2.5 GB, 25 días). Verifícalo en tu proveedor.
        270: {
            amount: 270,
            durationInDays: 25,
            unlimitedFreeData: false,
            freeDataInGB: 2.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime (completo)`,
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 5.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
        400: {
            amount: 400,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 5.5,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime (completo)`,
        },
        500: {
            amount: 500,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 8,
            extraDetails: `${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
        // 6 paquetes de 30 días. Los 7 GB incluyen la promoción de doble de datos del paquete de $200.
        1200: {
            amount: 1200,
            durationInDays: 180,
            unlimitedFreeData: false,
            freeDataInGB: 7,
            extraDetails: `6 paquetes de 30 días (7 GB cada 30 días) • ${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
        // 12 paquetes de 30 días.
        2400: {
            amount: 2400,
            durationInDays: 360,
            unlimitedFreeData: false,
            freeDataInGB: 7,
            extraDetails: `12 paquetes de 30 días (7 GB cada 30 días) • ${TELCEL_CALLS} • ${TELCEL_SOCIAL} • ${TELCEL_CLARO} • Amazon Prime Básico`,
        },
    },
    [TelcelProductType.INTERNET]: {
        10: {
            amount: 10,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 70,
            freeDataInGB: 0,
            extraDetails: "WhatsApp ilimitado (MEX, USA y CAN)",
        },
        20: {
            amount: 20,
            durationInDays: 2,
            unlimitedFreeData: false,
            freeDataInMB: 140,
            freeDataInGB: 0,
            extraDetails: "200 MB para Facebook y X • WhatsApp ilimitado (MEX, USA y CAN)",
        },
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 220,
            freeDataInGB: 0,
            extraDetails: "300 MB para Facebook y X • WhatsApp ilimitado (MEX, USA y CAN)",
        },
        50: {
            amount: 50,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInMB: 600,
            freeDataInGB: 0,
            extraDetails:
                "1 GB para Facebook, X, Snapchat e Instagram • WhatsApp ilimitado (MEX, USA y CAN)",
        },
        80: {
            amount: 80,
            durationInDays: 12,
            unlimitedFreeData: false,
            freeDataInGB: 1,
            extraDetails:
                "1.5 GB para Facebook, X, Snapchat e Instagram • WhatsApp ilimitado (MEX, USA y CAN)",
        },
        100: {
            amount: 100,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 1.8,
            extraDetails: "Redes sociales ilimitadas • Amazon Prime Video Básico",
        },
        150: {
            amount: 150,
            durationInDays: 25,
            unlimitedFreeData: false,
            freeDataInGB: 3,
            extraDetails: `Redes sociales ilimitadas • ${TELCEL_CLARO} • Amazon Prime Video Básico`,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 4,
            extraDetails: `Redes sociales ilimitadas • ${TELCEL_CLARO} • Amazon Prime Video Básico`,
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 6.5,
            extraDetails: `Redes sociales ilimitadas • ${TELCEL_CLARO} • Amazon Prime Video Básico`,
        },
        500: {
            amount: 500,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 10,
            extraDetails: `Redes sociales ilimitadas • ${TELCEL_CLARO} • Amazon Prime Video Básico`,
        },
    },
    [TelcelProductType.INTERNET_POR_TIEMPO]: {
        10: {
            amount: 10,
            durationInHours: 1,
            durationInDays: 0,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: "Internet ilimitado durante 1 hora",
        },
        15: {
            amount: 15,
            durationInHours: 2,
            durationInDays: 0,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: "Internet ilimitado durante 2 horas",
        },
        // Nuevo: estaba en la API y no en tu archivo.
        25: {
            amount: 25,
            durationInHours: 4,
            durationInDays: 0,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: "Internet ilimitado durante 4 horas",
        },
    },
};

const BAIT_CALLS = "Llamadas y mensajes (MEX, USA y CAN)";

const BAIT_PRODUCTS: ProductTypesAndDetails = {
    [BaitProductType.SALDO]: {
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInGB: 1,
            extraDetails:
                "500 MB para redes sociales • 250 minutos y 125 SMS (MEX, USA y CAN) • Comparte datos",
        },
        50: {
            amount: 50,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInGB: 2,
            extraDetails: `Redes sociales incluidas • ${BAIT_CALLS} • Comparte datos`,
        },
        60: {
            amount: 60,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInGB: 4,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        // Nuevo: estaba en la API y no en tu archivo.
        65: {
            amount: 65,
            durationInDays: 7,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Membresía de Salud (7 días) • Comparte internet`,
        },
        100: {
            amount: 100,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 5,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        // ⚠️ La API dice internet ilimitado; un agregador lo lista como 4 GB. Confírmalo.
        120: {
            amount: 120,
            durationInDays: 15,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Comparte datos`,
        },
        125: {
            amount: 125,
            durationInDays: 20,
            unlimitedFreeData: false,
            freeDataInGB: 8,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        // Nuevo: estaba en la API y no en tu archivo.
        135: {
            amount: 135,
            durationInDays: 15,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Membresía de Salud (15 días) • Comparte internet`,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 12,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        230: {
            amount: 230,
            durationInDays: 30,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Comparte datos`,
        },
        250: {
            amount: 250,
            durationInDays: 30,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Membresía de Salud Individual`,
        },
        // Nuevo: estaba en la API y no en tu archivo.
        299: {
            amount: 299,
            durationInDays: 30,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Curso de inglés • Comparte datos • Después de 15 GB baja la velocidad`,
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • Comparte datos`,
        },
        // ⚠️ La API dice "3 días", que parece un error. Usé 30 días, como reporta Expansión para los
        // ilimitados de $230 a $349.
        349: {
            amount: 349,
            durationInDays: 30,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `${BAIT_CALLS} • ViX Premium`,
        },
    },
    [BaitProductType.PAQUETE]: {
        // ⚠️ $550 por 12 GB y 30 días es raro frente a la recarga de $200 con los mismos 12 GB. Confirma la vigencia.
        550: {
            amount: 550,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 12,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        // ⚠️ La API dice 90 días; un agregador dice 365. Confirma la vigencia.
        800: {
            amount: 800,
            durationInDays: 90,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        1000: {
            amount: 1000,
            durationInDays: 180,
            unlimitedFreeData: false,
            freeDataInGB: 12,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        1500: {
            amount: 1500,
            durationInDays: 180,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        2000: {
            amount: 2000,
            durationInDays: 365,
            unlimitedFreeData: false,
            freeDataInGB: 12,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        2300: {
            amount: 2300,
            durationInDays: 365,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
        3000: {
            amount: 3000,
            durationInDays: 365,
            unlimitedFreeData: true,
            freeDataInGB: 0,
            extraDetails: `Redes sociales ilimitadas • ${BAIT_CALLS} • Comparte datos`,
        },
    },
    [BaitProductType.INTERNET_EN_CASA]: {
        99: {
            amount: 99,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInGB: 30,
            extraDetails: "Internet en casa",
        },
        349: {
            amount: 349,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 120,
            extraDetails: "Internet en casa • Comparte internet",
        },
    },
    [BaitProductType.INTERNET_PORTATIL]: {
        110: {
            amount: 110,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 5,
            extraDetails: "3 GB para redes sociales • MiFi",
        },
        210: {
            amount: 210,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 10,
            extraDetails: "3 GB para redes sociales • MiFi",
        },
        410: {
            amount: 410,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 30,
            extraDetails: "3 GB para redes sociales • MiFi",
        },
    },
};

const ATT_CALLS = "SMS y minutos ilimitados (MEX y USA)";
const ATT_SOCIAL = "Redes sociales ilimitadas (sin video)";

const ATT_PRODUCTS: ProductTypesAndDetails = {
    [TelcelProductType.SALDO]: {
        10: {
            amount: 10,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 100,
            freeDataInGB: 0,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        // ⚠️ No aparece en tu API; solo estaba en tu archivo. Quítalo si tu proveedor no lo vende.
        15: {
            amount: 15,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 150,
            freeDataInGB: 0,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        20: {
            amount: 20,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 200,
            freeDataInGB: 0,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 300,
            freeDataInGB: 0,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        50: {
            amount: 50,
            durationInDays: 5,
            unlimitedFreeData: false,
            freeDataInMB: 750,
            freeDataInGB: 0,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        70: {
            amount: 70,
            durationInDays: 10,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        100: {
            amount: 100,
            durationInDays: 14,
            unlimitedFreeData: false,
            freeDataInGB: 2,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        120: {
            amount: 120,
            durationInDays: 21,
            unlimitedFreeData: false,
            freeDataInGB: 2.5,
            extraDetails: `${ATT_CALLS} • Redes sociales ilimitadas`,
        },
        150: {
            amount: 150,
            durationInDays: 25,
            unlimitedFreeData: false,
            freeDataInGB: 3,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 4,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 6,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        500: {
            amount: 500,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 10,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
        1000: {
            amount: 1000,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 20,
            extraDetails: `${ATT_CALLS} • ${ATT_SOCIAL}`,
        },
    },
};

const MOVISTAR_CALLS = "Minutos y SMS ilimitados";
const MOVISTAR_APPS =
    "WhatsApp, Instagram, Spotify, X, Threads, Tinder, SoundCloud, Uber, Waze, Maps, Pinterest, Deezer, Apple Music, TuneIn Radio, Shazam, Movistar Music, Black Clover, PUBG y Free Fire ilimitados";

// ⚠️ Todo Movistar viene de la API y no pude confirmarlo con la página oficial (ver notas abajo).
const MOVISTAR_PRODUCTS: ProductTypesAndDetails = {
    [TelcelProductType.SALDO]: {
        10: {
            amount: 10,
            durationInDays: 1,
            unlimitedFreeData: false,
            freeDataInMB: 100,
            freeDataInGB: 0,
            extraDetails: `${MOVISTAR_CALLS} • 200 MB para Facebook y Messenger • ${MOVISTAR_APPS}`,
        },
        20: {
            amount: 20,
            durationInDays: 2,
            unlimitedFreeData: false,
            freeDataInMB: 200,
            freeDataInGB: 0,
            extraDetails: `${MOVISTAR_CALLS} • 400 MB para Facebook y Messenger • ${MOVISTAR_APPS}`,
        },
        30: {
            amount: 30,
            durationInDays: 3,
            unlimitedFreeData: false,
            freeDataInMB: 300,
            freeDataInGB: 0,
            extraDetails: `${MOVISTAR_CALLS} • 600 MB para Facebook y Messenger • ${MOVISTAR_APPS}`,
        },
        // ⚠️ La API no trae detalles para $40, $70 y $400. Complétalos cuando los tengas.
        40: {
            amount: 40,
            durationInDays: 0,
            unlimitedFreeData: false,
            freeDataInGB: 0,
            extraDetails: "",
        },
        50: {
            amount: 50,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInMB: 500,
            freeDataInGB: 0,
            extraDetails: `${MOVISTAR_CALLS} • 2 GB para Facebook y Messenger • 250 MB para TikTok • ${MOVISTAR_APPS}`,
        },
        60: {
            amount: 60,
            durationInDays: 7,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: `${MOVISTAR_CALLS} • 2 GB para Facebook y Messenger • 300 MB para TikTok • ${MOVISTAR_APPS}`,
        },
        70: {
            amount: 70,
            durationInDays: 0,
            unlimitedFreeData: false,
            freeDataInGB: 0,
            extraDetails: "",
        },
        80: {
            amount: 80,
            durationInDays: 12,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: `${MOVISTAR_CALLS} • 2 GB para Facebook y Messenger • 500 MB para TikTok • ${MOVISTAR_APPS}`,
        },
        100: {
            amount: 100,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 750 MB para TikTok • ${MOVISTAR_APPS}`,
        },
        120: {
            amount: 120,
            durationInDays: 15,
            unlimitedFreeData: false,
            freeDataInGB: 4,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 1 GB para TikTok • ${MOVISTAR_APPS}`,
        },
        150: {
            amount: 150,
            durationInDays: 25,
            unlimitedFreeData: false,
            freeDataInGB: 2.3,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 1.15 GB para TikTok • ${MOVISTAR_APPS}`,
        },
        200: {
            amount: 200,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 3,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 1.5 GB para TikTok • ${MOVISTAR_APPS}`,
        },
        250: {
            amount: 250,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 1.5,
            extraDetails: "2000 MB para WhatsApp, Facebook y X",
        },
        300: {
            amount: 300,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 4.5,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 2 GB para TikTok • ${MOVISTAR_APPS}`,
        },
        400: {
            amount: 400,
            durationInDays: 0,
            unlimitedFreeData: false,
            freeDataInGB: 0,
            extraDetails: "",
        },
        500: {
            amount: 500,
            durationInDays: 30,
            unlimitedFreeData: false,
            freeDataInGB: 7.5,
            extraDetails: `${MOVISTAR_CALLS} • Facebook y Messenger ilimitados • 3 GB para TikTok • ${MOVISTAR_APPS}`,
        },
    },
};

type CarrierProducts =
    | {
          carrier: "TELCEL";
          multiple: boolean;
          productTypes: Record<TelcelProductType, string>;
          products: typeof TELCEL_PRODUCTS;
      }
    | {
          carrier: "BAIT";
          multiple: boolean;
          productTypes: Record<BaitProductType, string>;
          products: typeof BAIT_PRODUCTS;
      }
    | {
          carrier: "ATT" | "MOVISTAR";
          multiple: boolean;
          productTypes: Record<"SALDO", string>;
          products: typeof ATT_PRODUCTS | typeof MOVISTAR_PRODUCTS;
      };

export const PRODUCTS: Record<Carrier, CarrierProducts> = {
    [Carrier.TELCEL]: {
        carrier: Carrier.TELCEL,
        multiple: true,
        productTypes: {
            [TelcelProductType.PAQUETE]: "Llamadas y mensajes ilimitados, datos y redes sociales",
            [TelcelProductType.INTERNET]:
                "Paquetes de datos y redes sociales, sin llamadas ni mensajes",
            [TelcelProductType.INTERNET_POR_TIEMPO]:
                "Paquetes de datos para navegar de forma ilimitada el tiempo que elijas",
            [TelcelProductType.SALDO]: "Saldo para el uso que quieras, datos y redes sociales",
        },
        products: TELCEL_PRODUCTS,
    },
    [Carrier.ATT]: {
        carrier: Carrier.ATT,
        multiple: false,
        productTypes: {
            [TelcelProductType.SALDO]: "Llamadas y mensajes ilimitados, datos y redes sociales",
        },
        products: ATT_PRODUCTS,
    },
    [Carrier.MOVISTAR]: {
        carrier: Carrier.MOVISTAR,
        multiple: false,
        productTypes: {
            [TelcelProductType.SALDO]:
                "Llamadas, mensajes, redes sociales, música, juegos y mapas ilimitados. Datos móviles",
        },
        products: MOVISTAR_PRODUCTS,
    },
    [Carrier.BAIT]: {
        carrier: Carrier.BAIT,
        multiple: true,
        productTypes: {
            [BaitProductType.SALDO]:
                "Datos, redes sociales, llamadas y mensajes en México, Estados Unidos y Canadá. Opciones desde 3 hasta 30 días, algunas con internet ilimitado",
            [BaitProductType.PAQUETE]:
                "Paquetes de larga duración, hasta 1 año, con datos o internet ilimitado, redes sociales, llamadas y mensajes",
            [BaitProductType.INTERNET_EN_CASA]:
                "Paquetes de datos para tu internet en casa, de 7 a 30 días",
            [BaitProductType.INTERNET_PORTATIL]:
                "Paquetes de datos para tu MiFi, con GB extra para redes sociales por 30 días",
        },
        products: BAIT_PRODUCTS,
    },
} as const;
