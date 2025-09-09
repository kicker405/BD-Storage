# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - link "BD Storage" [ref=e4] [cursor=pointer]:
      - /url: /ru
      - generic [ref=e5] [cursor=pointer]: BD Storage
  - main [ref=e7]:
    - generic [ref=e9]:
      - heading "Войти" [level=2] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e12]:
          - generic [ref=e13]: Email
          - textbox "Email" [active] [ref=e14]
        - generic [ref=e15]:
          - generic [ref=e16]: Пароль
          - textbox "Пароль" [ref=e17]
        - generic [ref=e18]:
          - generic [ref=e20]:
            - checkbox "Запомнить меня" [ref=e21]
            - generic [ref=e22]: Запомнить меня
          - link "Зарегистрироваться" [ref=e24] [cursor=pointer]:
            - /url: /ru/users/sign_up
        - generic [ref=e25]:
          - button "Войти" [ref=e26] [cursor=pointer]
          - link "Keycloak авторизация" [ref=e27] [cursor=pointer]:
            - /url: https://keycloak.dev.burworld.ru/realms/master/protocol/openid-connect/auth?response_type=code&client_id=viewd&scope=openid%20profile&redirect_uri=https://viewd.dev.burworld.ru/ru/users/auth
```