Feature: Flight Booking using Excel data

  Scenario Outline: <tcId> - Flight booking
    Given the flight booking page is opened
    When the user enters flight details for "<tcId>"
    And the user searches and books a flight
    And the user enters passenger details for "<tcId>"
    Then the booking should be confirmed

    Examples:
      | tcId |
      | TC01 |
      | TC02 |
      | TC03 |
      | TC04 |
      | TC05 |
      | TC06 |
      | TC07 |
      | TC08 |
      | TC09 |
      | TC10 |
      
