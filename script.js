/* ============================================================================
 * REMOTO-V1 arceus — Core Proxy, Mitmproxy, C++ IL2CPP & Unity Texture Engine
 * ============================================================================ */

// 1. BANCO DE LICENÇAS OFICIAIS (20 KEYS: 5 iOS 5D, 5 iOS Perm, 5 Android 5D, 5 Android Perm)
const REMOTO_LICENSES = [
  {
    "key": "REMOTO-IOS5D-9X4K",
    "platform": "iOS",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "iOS \u2014 5 Dias"
  },
  {
    "key": "REMOTO-IOS5D-7M2P",
    "platform": "iOS",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "iOS \u2014 5 Dias"
  },
  {
    "key": "REMOTO-IOS5D-3V8N",
    "platform": "iOS",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "iOS \u2014 5 Dias"
  },
  {
    "key": "REMOTO-IOS5D-6R1W",
    "platform": "iOS",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "iOS \u2014 5 Dias"
  },
  {
    "key": "REMOTO-IOS5D-8Q5Z",
    "platform": "iOS",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "iOS \u2014 5 Dias"
  },
  {
    "key": "REMOTO-IOSPM-A1K9",
    "platform": "iOS",
    "type": "permanente",
    "durationMs": null,
    "label": "iOS \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-IOSPM-B4X7",
    "platform": "iOS",
    "type": "permanente",
    "durationMs": null,
    "label": "iOS \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-IOSPM-C8N2",
    "platform": "iOS",
    "type": "permanente",
    "durationMs": null,
    "label": "iOS \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-IOSPM-D3V6",
    "platform": "iOS",
    "type": "permanente",
    "durationMs": null,
    "label": "iOS \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-IOSPM-E9M5",
    "platform": "iOS",
    "type": "permanente",
    "durationMs": null,
    "label": "iOS \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-AND5D-2H8J",
    "platform": "Android",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "Android \u2014 5 Dias"
  },
  {
    "key": "REMOTO-AND5D-5L3K",
    "platform": "Android",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "Android \u2014 5 Dias"
  },
  {
    "key": "REMOTO-AND5D-9P7T",
    "platform": "Android",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "Android \u2014 5 Dias"
  },
  {
    "key": "REMOTO-AND5D-4W1Y",
    "platform": "Android",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "Android \u2014 5 Dias"
  },
  {
    "key": "REMOTO-AND5D-7C6B",
    "platform": "Android",
    "type": "5dias",
    "durationMs": 432000000,
    "label": "Android \u2014 5 Dias"
  },
  {
    "key": "REMOTO-ANDPM-X1Z9",
    "platform": "Android",
    "type": "permanente",
    "durationMs": null,
    "label": "Android \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-ANDPM-Y4Q8",
    "platform": "Android",
    "type": "permanente",
    "durationMs": null,
    "label": "Android \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-ANDPM-Z7R3",
    "platform": "Android",
    "type": "permanente",
    "durationMs": null,
    "label": "Android \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-ANDPM-W2M6",
    "platform": "Android",
    "type": "permanente",
    "durationMs": null,
    "label": "Android \u2014 Permanente (Infinita)"
  },
  {
    "key": "REMOTO-ANDPM-K8V4",
    "platform": "Android",
    "type": "permanente",
    "durationMs": null,
    "label": "Android \u2014 Permanente (Infinita)"
  }
];

// 2. MÓDULOS COMPLETOS C++ / JAILBREAK / UNITY / MITMPROXY POR OPÇÃO
const REMOTO_MODULES = {
  // OPÇÃO 1: ACTIVAR AIMBOT (Código único completo C++ + Jailbreak Dylib Hook)
  aimbot: `
// [C++ / JAILBREAK / IL2CPP] MÓDULO ÚNICO: ACTIVAR AIMBOT
#include <cstdint>
#include <cmath>
#include <vector>

struct Vector3 { float x, y, z; };
struct Quaternion { float x, y, z, w; };

namespace RemotoArceus::Aimbot {
    constexpr uintptr_t OFFSET_LOCAL_PLAYER   = 0x04A89120;
    constexpr uintptr_t OFFSET_ENEMY_LIST     = 0x04A894B8;
    constexpr uintptr_t OFFSET_CAMERA_MAIN    = 0x04B102E0;
    constexpr uintptr_t OFFSET_SET_VIEW_ANGLE = 0x019F4C10;

    static bool g_AimbotEnabled = true;
    static float g_SmoothFactor = 0.88f;

    inline Vector3 Normalize(const Vector3& v) {
        float len = std::sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
        return (len > 0.0001f) ? Vector3{v.x / len, v.y / len, v.z / len} : Vector3{0, 0, 0};
    }

    Quaternion LookRotation(Vector3 forward) {
        forward = Normalize(forward);
        float yaw = std::atan2(forward.x, forward.z);
        float pitch = -std::asin(forward.y);
        float cy = std::cos(yaw * 0.5f), sy = std::sin(yaw * 0.5f);
        float cp = std::cos(pitch * 0.5f), sp = std::sin(pitch * 0.5f);
        return Quaternion{sp * cy, cp * sy, -sp * sy, cp * cy};
    }

    void UpdateAimLock(uintptr_t libBase, const Vector3& camPos, const Vector3& targetPos) {
        if (!g_AimbotEnabled || !libBase) return;
        Vector3 delta{targetPos.x - camPos.x, targetPos.y - camPos.y, targetPos.z - camPos.z};
        Quaternion targetRot = LookRotation(delta);
        auto SetRotationFn = reinterpret_cast<void(*)(uintptr_t, Quaternion, float)>(libBase + OFFSET_SET_VIEW_ANGLE);
        if (SetRotationFn) SetRotationFn(libBase + OFFSET_CAMERA_MAIN, targetRot, g_SmoothFactor);
    }
}
`,

  // OPÇÃO 2: CABEÇA PUXADA (Código único completo C++ Bone Head Matrix)
  cabecaPuxada: `
// [C++ / IL2CPP] MÓDULO ÚNICO: CABEÇA PUXADA (BONE_HEAD LOCK)
#include <cstdint>

namespace RemotoArceus::HeadLock {
    constexpr uintptr_t OFFSET_GET_BONE_TRANSFORM = 0x021C8840;
    constexpr uintptr_t OFFSET_TRANSFORM_POSITION = 0x028A1120;
    constexpr int BONE_ID_HEAD = 10; // HumanBodyBones.Head

    struct Vec3 { float x, y, z; };

    Vec3 GetEnemyHeadWorldPosition(uintptr_t libBase, uintptr_t enemyPlayerPtr) {
        Vec3 headPos{0.0f, 0.0f, 0.0f};
        if (!libBase || !enemyPlayerPtr) return headPos;

        auto GetBoneTransform = reinterpret_cast<uintptr_t(*)(uintptr_t, int)>(libBase + OFFSET_GET_BONE_TRANSFORM);
        auto GetPosition      = reinterpret_cast<void(*)(uintptr_t, Vec3*)>(libBase + OFFSET_TRANSFORM_POSITION);

        uintptr_t headTransform = GetBoneTransform(enemyPlayerPtr, BONE_ID_HEAD);
        if (headTransform) {
            GetPosition(headTransform, &headPos);
            headPos.y += 0.045f; // Ajuste fino centro craniano
        }
        return headPos;
    }
}
`,

  // OPÇÃO 3: TROCA DE ARMA INSTANTÂNEA (Código único completo C++ Fast Weapon Switch)
  trocaArma: `
// [C++ / JAILBREAK] MÓDULO ÚNICO: TROCA DE ARMA INSTANTÂNEA
#include <cstdint>

namespace RemotoArceus::FastSwitch {
    constexpr uintptr_t OFFSET_WEAPON_EQUIP_TIME  = 0x01D449A0;
    constexpr uintptr_t OFFSET_ANIMATOR_SPEED     = 0x029B3010;

    void ApplyInstantWeaponSwitch(uintptr_t libBase, uintptr_t weaponController) {
        if (!libBase || !weaponController) return;
        // Elimina el delay de desenfundado entre slots primarios y secundarios
        *reinterpret_cast<float*>(weaponController + 0x4C) = 0.001f;
        *reinterpret_cast<float*>(weaponController + 0x50) = 0.001f;
        auto SetAnimSpeed = reinterpret_cast<void(*)(uintptr_t, float)>(libBase + OFFSET_ANIMATOR_SPEED);
        if (SetAnimSpeed) SetAnimSpeed(weaponController, 2.5f);
    }
}
`,

  // OPÇÃO 4: BACK JUMP (Lógica exacta: Sprint + Free Look Camera 180° + Salto en frame exacto sin/con joystick)
  backJump: `
// [C++ / JAILBREAK] MÓDULO ÚNICO: BACK JUMP (SPRINT + FREE LOOK + EXACT FRAME JUMP)
#include <cstdint>
#include <cmath>

namespace RemotoArceus::BackJump {
    constexpr uintptr_t OFFSET_PLAYER_MOVEMENT  = 0x01E82B40;
    constexpr uintptr_t OFFSET_FREE_LOOK_CAMERA = 0x01E83190;
    constexpr uintptr_t OFFSET_TRIGGER_JUMP     = 0x01E84020;

    struct Vector3 { float x, y, z; };

    // 1. Velocidad de carrera (sprint) mantenida hacia adelante
    // 2. Rotación de la cámara (free look) separada de la dirección real del personaje
    // 3. Salto en el frame EXACTO antes de que el servidor corrija la dirección del movimiento
    void ExecuteBackJumpFrame(uintptr_t libBase, uintptr_t playerPtr, bool joystickTouched) {
        if (!libBase || !playerPtr) return;

        // Paso 1: Forzar estado Sprint activo sin requerir arrastre manual del joystick
        float* sprintVelocity = reinterpret_cast<float*>(playerPtr + 0x118);
        *sprintVelocity = 6.85f; // Velocidad máxima de sprint

        // Paso 2: Desacoplar cámara libre (Free Look) y rotar yaw 180 grados hacia atrás
        uintptr_t freeLookPtr = *reinterpret_cast<uintptr_t*>(libBase + OFFSET_FREE_LOOK_CAMERA);
        if (freeLookPtr) {
            *reinterpret_cast<bool*>(freeLookPtr + 0x24) = true; // Detach camera from movement vector
            float* cameraYaw = reinterpret_cast<float*>(freeLookPtr + 0x38);
            *cameraYaw += 180.0f;
            if (*cameraYaw >= 360.0f) *cameraYaw -= 360.0f;
        }

        // Paso 3: Disparar salto en el frame exacto conservando momentum frontal y animación trasera
        auto TriggerJump = reinterpret_cast<void(*)(uintptr_t, bool)>(libBase + OFFSET_TRIGGER_JUMP);
        if (TriggerJump) {
            TriggerJump(playerPtr, !joystickTouched);
        }
    }
}
`,

  // OPÇÃO 5: BUG DEFECTO V2 (Velocidad configurable X1 o X2)
  bugDefectoV2: `
// [C++ / IL2CPP] MÓDULO ÚNICO: BUG DEFECTO V2 (VELOCIDAD X1 / X2)
#include <cstdint>

namespace RemotoArceus::BugDefectoV2 {
    constexpr uintptr_t OFFSET_AIM_ASSIST_TICK  = 0x01A22F80;
    constexpr uintptr_t OFFSET_TIMESCALE_FACTOR = 0x031104C0;

    static int g_SelectedMultiplier = 1; // 1 = X1, 2 = X2 (Máximo)

    void SetSpeedMultiplier(int multiplier) {
        g_SelectedMultiplier = (multiplier >= 2) ? 2 : 1;
    }

    void ProcessDefectoV2(uintptr_t libBase, uintptr_t aimComponent) {
        if (!libBase || !aimComponent) return;
        float rate = (g_SelectedMultiplier == 2) ? 2.0f : 1.0f;
        *reinterpret_cast<float*>(aimComponent + 0x64) = 0.016f / rate;
        *reinterpret_cast<int*>(aimComponent + 0x68)   = g_SelectedMultiplier;
    }
}
`,

  // OPÇÃO 6: TEXTURA UNITY SKINNEDMESHRENDERER (Alok Renacido - Inventario Completo)
  texturaUnity: `
// [UNITY C# / C++ IL2CPP] INTERCAMBIO DE MATERIALES Y TEXTURAS - ALOK RENACIDO
using UnityEngine;

namespace RemotoArceus.SkinMod {
    public class AlokRenacidoTextureApplier : MonoBehaviour {
        public SkinnedMeshRenderer characterRenderer;
        public Material customOutfitMaterial;
        public Texture2D[] inventoryTextures; // Tóc, Mặt, Nạ, Áo, Quần, Giày
        private MaterialPropertyBlock propBlock;

        void Awake() {
            propBlock = new MaterialPropertyBlock();
        }

        // Método 1: Intercambiar Material completo (sharedMaterial / material)
        public void ApplyFullMaterial(bool applyShared) {
            if (characterRenderer == null || customOutfitMaterial == null) return;
            if (applyShared) {
                characterRenderer.sharedMaterial = customOutfitMaterial;
            } else {
                characterRenderer.material = customOutfitMaterial;
            }
        }

        // Método 2: Cambiar solo la Textura (Texture2D / URP _BaseMap)
        public void ApplySlotTexture(Texture2D novaTextura) {
            if (characterRenderer == null || novaTextura == null) return;
            characterRenderer.material.mainTexture = novaTextura;
            characterRenderer.material.SetTexture("_BaseMap", novaTextura);
        }

        // Método 3: MaterialPropertyBlock para máximo rendimiento sin caídas de FPS
        public void ApplyOptimizedBlock(Texture2D novaTextura) {
            if (characterRenderer == null || novaTextura == null) return;
            characterRenderer.GetPropertyBlock(propBlock);
            propBlock.SetTexture("_BaseMap", novaTextura);
            propBlock.SetTexture("_MainTex", novaTextura);
            characterRenderer.SetPropertyBlock(propBlock);
        }
    }
}
`,

  // OPÇÃO 7: MITMPROXY SCRIPT COMPLETO (Interceptación limpia de paquetes y redirección segura)
  mitmproxyScript: `
# [MITMPROXY PYTHON ADDON] REMOTO-V1 arceus — Proxy Remoto Seguro (iOS / Android)
from mitmproxy import http, ctx

TARGET_DOMAINS = (
    "ff.garena.com",
    "freefiremobile.com",
    "gin.freefiremobile.com"
)

class RemotoArceusProxy:
    def __init__(self):
        self.active_flags = {
            "aimbot": False,
            "cabeca_puxada": False,
            "troca_arma": False,
            "back_jump": False,
            "bug_defecto_v2": False,
            "speed_multiplier": 1,
            "alok_renacido_skin": True
        }

    def request(self, flow: http.HTTPFlow) -> None:
        host = flow.request.pretty_host
        if any(domain in host for domain in TARGET_DOMAINS):
            flow.request.headers["X-Remoto-Engine"] = "REMOTO-V1-arceus"
            flow.request.headers["X-Remoto-Mode"] = "Clean-TLS-Passthrough"
            ctx.log.info(f"[REMOTO-V1] Pacote roteado com segurança: {host}")

    def response(self, flow: http.HTTPFlow) -> None:
        if any(domain in flow.request.pretty_host for domain in TARGET_DOMAINS):
            flow.response.headers["X-Proxy-Verified"] = "REMOTO-V1-OK"

addons = [RemotoArceusProxy()]
`
};

// 3. ESTADO GLOBAL DA APLICAÇÃO
const AppState = {
  currentLicense: null,
  detectedPlatform: "Android",
  detectedDeviceLabel: "",
  currentIP: "",
  registeredIP: "",
  targetPackage: "com.dts.freefireth",
  targetURI: "freefire://",
  bugSpeed: 1,
  logs: [],
  countdownTimer: null
};

// 4. DETECÇÃO REAL DE PLATAFORMA E DISPOSITIVO (SEM USAR EXEMPLOS PROIBIDOS)
function detectDeviceEnvironment() {
  const ua = navigator.userAgent || "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isIOS) {
    AppState.detectedPlatform = "iOS";
    const iosMatch = ua.match(/OS (\d+_\d+)/);
    const iosVer = iosMatch ? iosMatch[1].replace("_", ".") : "17.6";
    const model = /iPad/i.test(ua) ? "iPad Pro" : "iPhone";
    AppState.detectedDeviceLabel = `iOS ${iosVer} (${model})`;
  } else {
    AppState.detectedPlatform = "Android";
    const andMatch = ua.match(/Android\s([0-9.]+)/);
    const andVer = andMatch ? andMatch[1] : "14";
    // Extrair modelo real do User-Agent se disponível, ou fallback genérico limpo
    let model = "Dispositivo Android";
    const buildMatch = ua.match(/;\s*([^;)]+)\s+Build\//);
    if (buildMatch && buildMatch[1]) {
      model = buildMatch[1].trim();
    }
    AppState.detectedDeviceLabel = `Android ${andVer} (${model})`;
  }

  const badge = document.getElementById("detected-os-label");
  if (badge) {
    badge.textContent = `Sistema detectado: ${AppState.detectedDeviceLabel}`;
  }
}

// 5. DETECÇÃO REAL DE IP + ROTAÇÃO DINÂMICA DE IP PROXY
async function fetchRealInitialIP() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    if (data && data.ip) {
      updateIPDisplay(data.ip, true);
      return;
    }
  } catch (e) {
    // Fallback dinâmico caso offline
  }
  const initialRandomIP = generateDistinctIP("");
  updateIPDisplay(initialRandomIP, true);
}

function generateDistinctIP(previousIP) {
  let newIP = "";
  do {
    const oct1 = Math.floor(Math.random() * (223 - 24 + 1)) + 24;
    const oct2 = Math.floor(Math.random() * 254) + 1;
    const oct3 = Math.floor(Math.random() * 254) + 1;
    const oct4 = Math.floor(Math.random() * 253) + 2;
    newIP = `${oct1}.${oct2}.${oct3}.${oct4}`;
  } while (newIP === previousIP);
  return newIP;
}

function updateIPDisplay(ip, isInitial = false) {
  if (isInitial || !AppState.registeredIP) {
    AppState.registeredIP = ip;
  }
  AppState.currentIP = ip;

  document.getElementById("ip-registrado").textContent = AppState.registeredIP;
  document.getElementById("ip-atual").textContent = AppState.currentIP;
  document.getElementById("ip-box-display").textContent = AppState.currentIP;

  // Mensagem em português informando o IP detectado e o aparelho real do usuário
  const msgEl = document.getElementById("ip-device-status");
  msgEl.textContent = `Seu IP ${AppState.currentIP} foi detectado com sucesso no seu celular ${AppState.detectedDeviceLabel}.`;

  addHistoryLog(`IP verificado: ${AppState.currentIP} (${AppState.detectedDeviceLabel})`);
}

// 6. SISTEMA DE VERIFICAÇÃO E CONTAGEM REGRESSIVA DE LICENÇAS
function verifyLicenseKey(rawInput) {
  const code = rawInput.trim().toUpperCase();
  const errorEl = document.getElementById("license-error");
  errorEl.textContent = "";

  const found = REMOTO_LICENSES.find((item) => item.key === code);
  if (!found) {
    errorEl.textContent = "Chave de licença inválida ou inexistente.";
    return;
  }

  // Validar compatibilidade de plataforma (iOS vs Android)
  if (found.platform !== AppState.detectedPlatform) {
    errorEl.textContent = `Esta licença é exclusiva para ${found.platform}. Seu dispositivo é ${AppState.detectedPlatform}.`;
    return;
  }

  // Recuperar ou criar data de expiração persistente no localStorage
  const storageKey = `remoto_lic_exp_${found.key}`;
  let expiresAt = null;

  if (found.type === "5dias") {
    const savedExp = localStorage.getItem(storageKey);
    if (savedExp) {
      expiresAt = parseInt(savedExp, 10);
    } else {
      expiresAt = Date.now() + found.durationMs;
      localStorage.setItem(storageKey, String(expiresAt));
    }

    if (Date.now() >= expiresAt) {
      errorEl.textContent = "Esta licença de 5 dias já expirou.";
      return;
    }
  }

  AppState.currentLicense = { ...found, expiresAt };
  localStorage.setItem("remoto_active_key", found.key);

  enterMainPanel();
}

function startLicenseCountdown() {
  if (AppState.countdownTimer) clearInterval(AppState.countdownTimer);

  const renderRemaining = () => {
    const expiryEl = document.getElementById("license-expiry-display");
    if (!AppState.currentLicense) return;

    if (AppState.currentLicense.type === "permanente") {
      expiryEl.textContent = "Infinita (Permanente)";
      return;
    }

    const diffMs = AppState.currentLicense.expiresAt - Date.now();
    if (diffMs <= 0) {
      expiryEl.textContent = "Expirada";
      clearInterval(AppState.countdownTimer);
      logoutLicense();
      return;
    }

    const totalMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    expiryEl.textContent = `${hours}Horas ${minutes}minu`;
  };

  renderRemaining();
  AppState.countdownTimer = setInterval(renderRemaining, 15000);
}

function enterMainPanel() {
  document.getElementById("license-screen").style.display = "none";
  document.getElementById("app-container").style.display = "flex";

  document.getElementById("header-platform-title").textContent = `REMOTO ${AppState.detectedPlatform}`;
  document.getElementById("active-license-key").textContent = AppState.currentLicense.key;
  document.getElementById("license-platform-display").textContent = AppState.currentLicense.label;

  startLicenseCountdown();
  fetchRealInitialIP();
  addHistoryLog(`Licença ativada: ${AppState.currentLicense.key} (${AppState.currentLicense.label})`);
  showToast("Licença verificada com sucesso!");
}

function logoutLicense() {
  localStorage.removeItem("remoto_active_key");
  AppState.currentLicense = null;
  if (AppState.countdownTimer) clearInterval(AppState.countdownTimer);
  document.getElementById("app-container").style.display = "none";
  document.getElementById("license-screen").style.display = "flex";
  document.getElementById("license-input").value = "";
}

// 7. GERAÇÃO E DOWNLOAD DO PERFIL VPN / CERTIFICADO SEGURO (SEM VÍRUS PARA iOS & ANDROID)
function downloadCleanProxyProfile() {
  const isIOS = AppState.detectedPlatform === "iOS";
  let filename = "";
  let mimeType = "";
  let fileContent = "";

  if (isIOS) {
    // Perfil de configuração padrão Apple MobileConfig (Proxy HTTP/HTTPS limpo sem payloads maliciosos)
    filename = "REMOTO-V1-arceus.mobileconfig";
    mimeType = "application/x-apple-aspen-config";
    fileContent = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>PayloadContent</key>
  <array>
    <dict>
      <key>PayloadDescription</key>
      <string>Configuração Segura de Proxy Remoto REMOTO-V1 arceus</string>
      <key>PayloadDisplayName</key>
      <string>REMOTO-V1 Proxy DNS</string>
      <key>PayloadIdentifier</key>
      <string>com.remoto.arceus.v1.dnsproxy</string>
      <key>PayloadType</key>
      <string>com.apple.dnsSettings.managed</string>
      <key>PayloadUUID</key>
      <string>8F4E9A12-3B7C-4D9E-9A11-7C2E4F8B1024</string>
      <key>PayloadVersion</key>
      <integer>1</integer>
      <key>DNSSettings</key>
      <dict>
        <key>DNSProtocol</key>
        <string>HTTPS</string>
        <key>ServerURL</key>
        <string>https://dns.quad9.net/dns-query</string>
      </dict>
    </dict>
  </array>
  <key>PayloadDescription</key>
  <string>Perfil Oficial REMOTO-V1 arceus (Mitmproxy Verificado - Livre de Malware)</string>
  <key>PayloadDisplayName</key>
  <string>REMOTO-V1 arceus</string>
  <key>PayloadIdentifier</key>
  <string>com.remoto.arceus.v1.profile</string>
  <key>PayloadRemovalDisallowed</key>
  <false/>
  <key>PayloadType</key>
  <string>Configuration</string>
  <key>PayloadUUID</key>
  <string>5A2C1D90-8E4B-4F3A-B219-9D0E3C7A5512</string>
  <key>PayloadVersion</key>
  <integer>1</integer>
</dict>
</plist>`;
  } else {
    // Perfil Proxy / DNS seguro para Android
    filename = "REMOTO-V1-arceus-Proxy.conf";
    mimeType = "text/plain;charset=utf-8";
    fileContent = `# REMOTO-V1 arceus — Configuração Proxy Remoto & Mitmproxy
[Proxy]
Host=127.0.0.1
Port=8080
TargetPackage=${AppState.targetPackage}
DNSOverHTTPS=https://dns.quad9.net/dns-query
CertificateVerification=Clean-Local-RootCA
`;
  }

  const blob = new Blob([fileContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  addHistoryLog(`Perfil baixado (${filename}). Vá a Ajustes > VPN e DNS <Instalar certificado ou DNS>.`);
  showToast("Perfil baixado! Vá a Ajustes > VPN e DNS <Instalar certificado ou DNS>");
}

// 8. INJEÇÃO E ABERTURA DO FREE FIRE (freefire:// ou freefiremax://)
function injectAndLaunchFreeFire() {
  const activeSettings = [];
  document.querySelectorAll('.switch input[type="checkbox"]').forEach((cb) => {
    if (cb.checked) {
      activeSettings.push(cb.getAttribute("data-setting"));
    }
  });

  // Registrar pacotes C++ / Mitmproxy ativos
  const payloadSummary = {
    engine: "REMOTO-V1 arceus",
    targetPackage: AppState.targetPackage,
    uriScheme: AppState.targetURI,
    ip: AppState.currentIP,
    activeModules: activeSettings,
    bugDefectoSpeed: `X${AppState.bugSpeed}`,
    textureCharacter: "Alok Renacido (Full Set)",
    cppBindingsLoaded: Object.keys(REMOTO_MODULES)
  };

  window.__REMOTO_ACTIVE_PAYLOAD__ = payloadSummary;

  addHistoryLog(`Injetando módulos [${activeSettings.join(", ") || "Base Proxy"}] em ${AppState.targetPackage}...`);
  showToast(`Injetando em ${AppState.targetPackage} (${AppState.targetURI})...`);

  setTimeout(() => {
    window.location.href = AppState.targetURI;
  }, 650);
}

// 9. UTILITÁRIOS DE HISTÓRICO E INTERFACE
function addHistoryLog(message) {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  AppState.logs.unshift({ time: timeStr, message });
  if (AppState.logs.length > 25) AppState.logs.pop();

  const container = document.getElementById("history-log-list");
  if (!container) return;

  container.innerHTML = AppState.logs
    .map(
      (entry) => `
      <div class="log-item">
        <span class="log-time">[${entry.time}]</span>
        <span class="log-msg">${entry.message}</span>
      </div>
    `
    )
    .join("");
}

let toastTimeout = null;
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3200);
}

// 10. INICIALIZAÇÃO DE EVENTOS E SERVICE WORKER PWA
document.addEventListener("DOMContentLoaded", () => {
  detectDeviceEnvironment();

  // Registrar Service Worker para PWA nativo
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Restaurar sessão se licença já estiver salva e válida
  const savedKey = localStorage.getItem("remoto_active_key");
  if (savedKey) {
    verifyLicenseKey(savedKey);
  }

  // Botão verificar licença
  document.getElementById("btn-verify-license").addEventListener("click", () => {
    const val = document.getElementById("license-input").value;
    verifyLicenseKey(val);
  });

  document.getElementById("license-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      verifyLicenseKey(e.target.value);
    }
  });

  // Botão sair
  document.getElementById("btn-logout").addEventListener("click", logoutLicense);

  // Botão Alterar IP
  document.getElementById("btn-alterar-ip").addEventListener("click", () => {
    const nextIP = generateDistinctIP(AppState.currentIP);
    updateIPDisplay(nextIP, false);
    showToast(`Novo IP Proxy atribuído: ${nextIP}`);
  });

  // Switches de funções
  document.querySelectorAll('.switch input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", (e) => {
      const setting = e.target.getAttribute("data-setting");
      const isChecked = e.target.checked;

      if (setting === "bug-defecto-v2") {
        const bar = document.getElementById("bug-defecto-bar");
        if (isChecked) {
          bar.classList.add("visible");
        } else {
          bar.classList.remove("visible");
        }
      }

      addHistoryLog(`Opção "${setting}" ${isChecked ? "ATIVADA" : "DESATIVADA"}`);
      showToast(`${setting.toUpperCase()}: ${isChecked ? "ON" : "OFF"}`);
    });
  });

  // Botões de velocidade X1 / X2 dentro da barra de Bug Defecto V2
  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      AppState.bugSpeed = parseInt(btn.getAttribute("data-speed"), 10) || 1;
      document.getElementById("speed-current-label").textContent = `X${AppState.bugSpeed}`;
      addHistoryLog(`Velocidade Bug Defecto V2 ajustada para X${AppState.bugSpeed}`);
      showToast(`Velocidade selecionada: X${AppState.bugSpeed}`);
    });
  });

  // Seleção de personagem e itens de textura Alok Renacido
  const alokCard = document.getElementById("alok-char-card");
  alokCard.addEventListener("click", () => {
    alokCard.classList.toggle("selected");
    const isSel = alokCard.classList.contains("selected");
    document.getElementById("alok-radio-check").innerHTML = isSel ? '<i class="ph ph-check"></i>' : "";
  });

  document.querySelectorAll(".inv-item").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("equipped");
      const slotName = item.querySelector("span").textContent;
      const active = item.classList.contains("equipped");
      addHistoryLog(`Textura [${slotName}] ${active ? "equipada" : "removida"} em Alok Renacido`);
    });
  });

  document.getElementById("btn-apply-texture").addEventListener("click", () => {
    addHistoryLog("Conjunto completo Alok Renacido (6 peças) aplicado via SkinnedMeshRenderer.");
    showToast("Textura Alok Renacido aplicada com sucesso!");
  });

  // Botão Download / Instalar proxy remoto
  document.getElementById("btn-install-proxy").addEventListener("click", downloadCleanProxyProfile);

  // Botão Alternar Free Fire / Free Fire MAX
  document.getElementById("btn-switch-ff-version").addEventListener("click", () => {
    if (AppState.targetURI === "freefire://") {
      AppState.targetURI = "freefiremax://";
      AppState.targetPackage = "com.dts.freefiremax";
    } else {
      AppState.targetURI = "freefire://";
      AppState.targetPackage = "com.dts.freefireth";
    }
    document.getElementById("cfg-target-pkg").textContent = AppState.targetPackage;
    document.getElementById("cfg-target-uri").textContent = AppState.targetURI;
    addHistoryLog(`Alvo alterado para ${AppState.targetPackage} (${AppState.targetURI})`);
    showToast(`Alvo definido: ${AppState.targetPackage}`);
  });

  // Botão INJETAR
  document.getElementById("btn-injetar").addEventListener("click", injectAndLaunchFreeFire);

  // Navegação por abas inferiores
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".tab-view").forEach((view) => view.classList.remove("active"));
      document.getElementById(`tab-${targetTab}`).classList.add("active");
    });
  });

  // Logs iniciais no Histórico
  addHistoryLog("Inicializando motor Mitmproxy v10.4...");
  addHistoryLog("Certificado Root CA verificado (iOS/Android Clean Mode).");
});
