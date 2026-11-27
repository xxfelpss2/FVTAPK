# MegaView — Projeto Android (Capacitor)

Este pacote contém o seu projeto **MegaView** adaptado para celular e estruturado com **Capacitor** para gerar um `.apk` Android com suporte nativo a streams `http://` (Cleartext), `CapacitorHttp` (sem bloqueio de CORS), controle do botão **Voltar** do Android e bloqueio de descanso de tela (`WakeLock`) durante a reprodução.

---

## Opção 1: Gerar o APK na Nuvem pelo GitHub (Sem instalar nada no PC)

1. Crie um repositório (público ou privado) no [GitHub](https://github.com/new).
2. Envie **todos os arquivos e pastas** deste `.zip` para o repositório (incluindo a pasta oculta `.github`).
3. No GitHub, acesse a aba **Actions** do repositório.
4. Selecione o workflow **Build Android APK** e clique em **Run workflow** (ou aguarde a execução automática após o envio).
5. Quando finalizar (cerca de 2 a 3 minutos), role até a seção **Artifacts** na página da execução e baixe **`MegaView-Android-APK`** (dentro dele está o arquivo `app-debug.apk` pronto para instalar no celular).

---

## Opção 2: Gerar o APK Localmente no Computador

### Pré-requisitos
- **Node.js 18+**
- **JDK 17** e **Android Studio** (ou Android SDK)

### Passo a passo
```bash
# 1. Instale as dependências do Capacitor
npm install

# 2. Crie o projeto Android e aplique as permissões HTTP/Cleartext automaticamente
npm run android:init

# 3A. Abrir no Android Studio (Build > Build Bundle(s) / APK(s) > Build APK(s))
npm run android:open

# 3B. OU compilar direto pelo terminal:
cd android
./gradlew assembleDebug   # No Windows use: gradlew.bat assembleDebug
```

O instalador será gerado em:
`android/app/build/outputs/apk/debug/app-debug.apk`
