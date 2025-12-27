# 🚨 PROJECT MANAGEMENT PROTOCOL
## ZERO TOLERANCE FOR RETRABALHO

### REGRA FUNDAMENTAL:
**SEMPRE verificar componentes reais ANTES de qualquer mudança**

### HIERARQUIA DE ARQUIVOS:
1. **FONTE DA VERDADE**: `src/components/` (.tsx + .module.css)
2. **SHOWCASE APENAS**: `dev-showcase-*.html`
3. **STORYBOOK**: Para testar componentes reais

### WORKFLOW OBRIGATÓRIO:
```
1. VERIFICAR: Que componentes existem em src/components/
2. EDITAR: Componentes reais primeiro (.tsx/.css)
3. TESTAR: No Storybook
4. ATUALIZAR: Demo HTML por último (se necessário)
```

### ANTES DE QUALQUER MUDANÇA:
- [ ] Mapear arquivos existentes
- [ ] Identificar fonte da verdade
- [ ] Verificar se não existe duplicação
- [ ] Definir ordem de edição

### VIOLAÇÕES DESTA REGRA = DESPERDÍCIO DE TOKENS

**Criado após retrabalho desnecessário em 2025-09-17**