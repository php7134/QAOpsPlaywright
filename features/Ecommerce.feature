Feature: Ecommerce Validations

    @Regression
  Scenario: Placing the Order
    Given a login to ecommerce application with "php7134@outlook.com" and "Pawan@16"
    When  add "Zara Coat 5" to the cart
    # Then  verify "Zara Coat 3" is displayed in the cart
    # When  enter valid details and place the order


    @Validations
  Scenario Outline: Placing the Order

    Given a login to ecommerce2 application with "<username>" and "<password>"
    Then verify error message is displayed 


    Examples:
      | username              | password  |
      | php7134@outlook.com   | awan@16    |
      | hello@123.com         | Hello@123   |
