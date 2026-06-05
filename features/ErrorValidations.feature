Feature: Ecommerce Validations

    @Validations
  Scenario Outline: Placing the Order

    Given a login to ecommerce2 application with "<username>" and "<password>"
    Then verify error message is displayed 


    Examples:
      | username              | password  |
      | php7134@outlook.com   | awan@16    |
      | hello@123.com         | Hello@123   |
