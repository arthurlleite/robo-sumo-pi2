// ============================================================
//  Estratégia de Combate v1.1 - parâmetros  [INT-1]
//  TRECHO PARA COLAR DENTRO DO `namespace config` DO config.h
//  (não altera nenhuma constante existente)
//
//  Reutiliza, sem alterar: TEMPO_GIRO_180_MS, TEMPO_RE_FUGA_MS,
//  VEL_GIRO_PCT, VEL_GIRO_SUAVE_PCT, LIMITE_TEMPORIZADOR_SEG_MS,
//  VEL_ATAQUE_PCT, OPONENTE_DIST_MAX_MM (800 mm, Sensor Inimigo).
//
//  Valores provisórios - ajustar nos ensaios do motor (#71).
//  Tipos: ajustar para o mesmo padrão das constantes já existentes.
// ============================================================

// ---------- ManobraFuga (INT-7) ----------
constexpr uint8_t  VEL_FUGA_PCT                 = 100;
constexpr uint16_t TEMPO_GIRO_90_MS             = TEMPO_GIRO_180_MS / 2;
constexpr uint16_t TEMPO_GIRO_135_MS            = TEMPO_GIRO_180_MS * 3 / 4;
constexpr uint16_t TEMPO_AVANCO_FUGA_MS         = 200;
constexpr uint16_t TEMPO_FREIO_INVERSAO_MS      = 20;   // pico de corrente na inversão (Energia)
constexpr uint16_t TEMPO_BORDA_INCONSISTENTE_MS = 300;  // persistindo -> PARADA_SEGURA (T11)
constexpr uint8_t  N_FUGAS_REPETIDAS            = 3;    // mesma borda acesa após N fugas -> PARADA_SEGURA (sensor travado em 1)

// ---------- decidirMovimento (INT-2) ----------
constexpr uint16_t DIST_ATAQUE_CENTRO_MM        = 300;  // CENTRO: abaixo disso ataca a VEL_ATAQUE_PCT
constexpr uint16_t DIST_CONTATO_MM              = 60;   // usado para calcular `travado` (VL53 mede a partir de 40 mm)
constexpr uint8_t  VEL_APROXIMACAO_PCT          = 80;   // alvo ainda não confirmado: velocidade reduzida (ver doc 3.2.2)
constexpr uint8_t  VEL_AJUSTE_PCT               = 70;   // CENTRO + lateral
constexpr uint16_t TEMPO_TRAVADO_MS             = 1500; // Energia
constexpr uint16_t TEMPO_VARIACAO_MS            = 150;
constexpr uint16_t TEMPO_MEMORIA_ALVO_MS        = 500;

// ---------- Busca (roda 55 mm, motor 120 rpm: ~0,35 m/s a 100%, abaixo do limite de 1,0 m/s) ----------
// Limite de borda: pct <= 347 / rpm_roda_100% * 100 (não restringe com o motor atual; ver doc 3.5.2)
constexpr uint8_t  VEL_BUSCA_GIRO_PCT           = 40;
constexpr uint8_t  VEL_BUSCA_AVANCO_PCT         = 40;
constexpr uint16_t TEMPO_GIRO_360_BUSCA_MS      =
    2u * TEMPO_GIRO_180_MS * VEL_GIRO_PCT / VEL_BUSCA_GIRO_PCT;
constexpr uint16_t TEMPO_BUSCA_AVANCO_MS        = 300;

// ---------- Falhas / modo degradado ----------
constexpr uint8_t  VEL_ATAQUE_DEGRADADO_PCT     = 70;
constexpr uint8_t  VEL_BUSCA_DEGRADADO_PCT      = 30;
constexpr uint8_t  FALHAS_CONSEC_VL53_MORTO     = 5;    // ciclos seguidos sem resposta no I2C (semRespostaConsecutivas)
constexpr uint16_t TEMPO_LACO_MAX_MS            = 20;   // 2 x período nominal de 10 ms
constexpr uint8_t  N_LACO_ATRASOS               = 3;

static_assert(VEL_BUSCA_DEGRADADO_PCT <= VEL_BUSCA_GIRO_PCT, "busca degradada deve ser mais lenta");
static_assert(TEMPO_LACO_MAX_MS < LIMITE_TEMPORIZADOR_SEG_MS, "laço atrasado deve ser detectado antes do watchdog");
static_assert(VEL_APROXIMACAO_PCT < VEL_ATAQUE_PCT, "velocidade plena só com o alvo confirmado (Eletrônica)");
static_assert(VEL_AJUSTE_PCT < VEL_APROXIMACAO_PCT, "curva CENTRO + lateral precisa da roda externa mais rápida");
static_assert(DIST_ATAQUE_CENTRO_MM < OPONENTE_DIST_MAX_MM, "ataque deve começar dentro do alcance de detecção");
static_assert(DIST_CONTATO_MM >= 40, "abaixo do alcance mínimo do VL53 em modo Short");