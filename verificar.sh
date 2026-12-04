#!/usr/bin/env bash
# verificar.sh - Verifica a estrutura do projeto Angular (Jecuz)

falhas=0; avisos=0
G=$'\e[32m'; R=$'\e[31m'; Y=$'\e[33m'; C=$'\e[36m'; N=$'\e[0m'
ok()     { echo "${G}[OK]    $1${N}"; }
falta()  { echo "${R}[FALTA] $1${N}"; falhas=$((falhas+1)); }
aviso()  { echo "${Y}[AVISO] $1${N}"; avisos=$((avisos+1)); }
titulo() { echo; echo "${C}=== $1 ===${N}"; }

resolve_ts() {  # $1 = pasta base, $2 = caminho relativo
  local p; p="$(realpath -m "$1/$2")"
  [ -f "$p.ts" ] || [ -f "$p/index.ts" ]
}

dica_maiusculas() {  # avisa se existe com maiusculas/minusculas diferentes
  local p d b achado
  p="$(realpath -m "$1/$2")"; d="$(dirname "$p")"; b="$(basename "$p")"
  [ -d "$d" ] || return
  achado="$(find "$d" -maxdepth 1 -iname "$b.ts" 2>/dev/null | head -1)"
  [ -n "$achado" ] && echo "         (existe com outro nome: $(basename "$achado") - no Linux maiusculas/minusculas contam)"
}

verificar() {
  titulo '1. Projeto'
  local raiz=""
  if [ -f package.json ]; then raiz="$PWD"
  else
    local pj; pj="$(find . -maxdepth 3 -name package.json -not -path '*/node_modules/*' | head -1)"
    [ -n "$pj" ] && raiz="$(cd "$(dirname "$pj")" && pwd)"
  fi
  if [ -z "$raiz" ]; then falta 'package.json nao encontrado. Entre na pasta do projeto (cd ...) e execute de novo.'; return; fi
  ok "Raiz do projeto: $raiz"
  local app="$raiz/src/app"

  local ng; ng="$(grep -oP '"@angular/core":\s*"\K[^"]+' "$raiz/package.json" | head -1)"
  if [ -n "$ng" ]; then ok "Angular: $ng"; else falta '@angular/core nao esta nas dependencias'; fi
  if [ -d "$app" ]; then ok 'src/app encontrado'; else falta 'src/app nao encontrado'; return; fi

  titulo '2. Rotas (app.routes.ts) e imports'
  local rotas="$app/app.routes.ts"
  if [ ! -f "$rotas" ]; then
    falta 'src/app/app.routes.ts nao encontrado'
  else
    ok 'app.routes.ts encontrado'
    while IFS= read -r rel; do
      if resolve_ts "$app" "$rel"; then ok "$rel"
      else falta "$rel  ->  ficheiro .ts nao existe"; dica_maiusculas "$app" "$rel"; fi
    done < <(grep -oP "(?:from\s+|import\()\s*'\K\.[^']+" "$rotas")

    if grep -q 'LandingPage' "$rotas"; then ok 'LandingPage presente em app.routes.ts'
    else falta 'LandingPage nao aparece em app.routes.ts'; fi

    local l1 l2
    l1="$(grep -n "path: ''" "$rotas" | head -1 | cut -d: -f1)"
    l2="$(grep -n "path: '\*\*'" "$rotas" | head -1 | cut -d: -f1)"
    if [ -n "$l1" ]; then ok "Rota raiz ('') definida"; else aviso "Nao ha rota com path ''"; fi
    if [ -n "$l1" ] && [ -n "$l2" ]; then
      if [ "$l1" -lt "$l2" ]; then ok "Ordem correta: '' antes de '**'"
      else falta "A rota '**' esta antes da rota ''"; fi
    fi
  fi

  titulo '3. Componente LandingPage'
  local achou=0 f pasta
  while IFS= read -r f; do
    achou=1; pasta="$(dirname "$f")"; echo "Pasta: $pasta"
    if grep -qP 'export\s+class\s+LandingPage' "$f"; then ok 'Classe LandingPage exportada'
    else falta 'export class LandingPage nao encontrado no .ts'; fi
    for ext in html scss; do
      if [ -f "$pasta/landing-page.$ext" ]; then ok "landing-page.$ext existe"
      else falta "landing-page.$ext nao existe"; fi
    done
    local t s
    t="$(grep -oP "templateUrl\s*:\s*'\K[^']+" "$f" | head -1)"
    if [ -n "$t" ]; then
      if [ -f "$pasta/$t" ]; then ok 'templateUrl aponta para ficheiro existente'
      else falta "templateUrl '$t' nao existe"; fi
    fi
    s="$(grep -oP "styleUrls?\s*:\s*\[?\s*'\K[^']+" "$f" | head -1)"
    if [ -n "$s" ]; then
      if [ -f "$pasta/$s" ]; then ok 'styleUrl aponta para ficheiro existente'
      else falta "styleUrl '$s' nao existe (verifique erro de digitacao, ex.: lnading)"; fi
    fi
  done < <(find "$app" -name 'landing-page.ts' 2>/dev/null)
  [ "$achou" -eq 0 ] && falta 'landing-page.ts nao encontrado em src/app'

  titulo '4. Ficheiros globais'
  local idx="$raiz/src/index.html"
  if [ -f "$idx" ]; then
    if grep -q 'Plus+Jakarta+Sans' "$idx"; then ok 'Fonte Plus Jakarta Sans no index.html'
    else aviso 'Falta o <link> da fonte Plus Jakarta Sans no index.html'; fi
    if grep -q '<app-root' "$idx"; then ok '<app-root> presente'; else falta '<app-root> nao encontrado no index.html'; fi
  else falta 'src/index.html nao encontrado'; fi

  local est; est="$(find "$raiz/src" -maxdepth 1 -name 'styles.*' | head -1)"
  if [ -n "$est" ]; then
    if tr '\n' ' ' < "$est" | grep -qP 'body\s*\{[^}]*margin\s*:\s*0'; then ok "body { margin: 0 } em $(basename "$est")"
    else aviso "Falta 'body { margin: 0; }' em $(basename "$est")"; fi
  else aviso 'Nenhum src/styles.* encontrado'; fi

  local hr=""
  for n in app.html app.component.html; do [ -z "$hr" ] && [ -f "$app/$n" ] && hr="$app/$n"; done
  if [ -n "$hr" ]; then
    if grep -q '<router-outlet' "$hr"; then ok "<router-outlet> em $(basename "$hr")"
    else falta "<router-outlet> nao encontrado em $(basename "$hr")"; fi
  else aviso 'app.html / app.component.html nao encontrado'; fi

  if [ -f "$app/app.config.ts" ]; then
    if grep -q 'provideRouter' "$app/app.config.ts"; then ok 'provideRouter em app.config.ts'
    else falta 'provideRouter nao encontrado em app.config.ts'; fi
  else aviso 'app.config.ts nao encontrado'; fi

  titulo '5. Ficheiros dos modulos'
  local m
  for m in \
    modules/jecuzHCM/jecuzHCM.routes.ts \
    modules/jecuzRecons/admin/components/jecuzRecons.routes.ts \
    modules/employeePortal/portal/jecuzEmployeePortal.routes.ts \
    modules/staffWebsite/staff-website.routes.ts \
    core/guards/auth.guard.ts; do
    if [ -f "$app/$m" ]; then ok "$m"; else falta "$m"; fi
  done

  titulo 'Resumo'
  if [ "$falhas" -eq 0 ]; then echo "${G}Falhas: $falhas   Avisos: $avisos${N}"
  else echo "${R}Falhas: $falhas   Avisos: $avisos${N}"; fi
  echo; echo 'Estrutura de src/app (2 niveis):'
  find "$app" -mindepth 1 -maxdepth 2 -type d | sed "s|$app/|  |" | sort
}

verificar
