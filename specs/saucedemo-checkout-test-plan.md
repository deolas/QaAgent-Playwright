# SCRUM-101 SauceDemo Checkout Test Plan

## Application Overview

Test the SauceDemo checkout flow at https://www.saucedemo.com using standard_user. Covers cart review, mandatory checkout fields, order overview and totals, completion, cancellation/navigation, empty-cart/login guards, invalid input behavior, and mobile layout. Exploration confirms the cart page has no total display, while the overview includes item subtotal, tax and total. Non-alphanumeric first name input is accepted by the live demo, contrary to AC5.

## Test Scenarios

### 1. SCRUM-101 Checkout

**Seed:** `tests/seed.spec.ts`

#### 1.1. Review cart item details and shopping options

**File:** `tests/saucedemo-checkout/cart-review.spec.ts`

**Steps:**
  1. Log in as standard_user and add Sauce Labs Backpack to the cart.
    - expect: The products inventory is displayed and the cart badge indicates one item.
  2. Open the cart.
      - expect: Cart displays quantity 1, product name, description, $29.99 price, and Remove control.
      - expect: Continue Shopping and Checkout buttons are available.
      - expect: Cart displays the item total as required by AC1. This expectation is currently not met by the live application.
  3. Click Continue Shopping.
    - expect: Products inventory is displayed again.

#### 1.2. Reject checkout when any required field is missing

**File:** `tests/saucedemo-checkout/required-fields.spec.ts`

**Steps:**
  1. Log in, add a product, open cart, and select Checkout.
    - expect: Checkout information form displays First Name, Last Name, Zip/Postal Code, Cancel and Continue.
  2. Leave all fields blank and click Continue.
    - expect: An error identifies First Name as required and the page remains on checkout information.
  3. Enter First Name only and click Continue.
    - expect: An error identifies Last Name as required.
  4. Enter First and Last Name only and click Continue.
    - expect: An error identifies Zip/Postal Code as required.

#### 1.3. Review order information and calculated totals

**File:** `tests/saucedemo-checkout/order-overview.spec.ts`

**Steps:**
  1. Log in, add Sauce Labs Backpack, open Checkout, and enter valid first name, last name, and postal code.
    - expect: The checkout overview is displayed.
  2. Inspect the order item, payment, shipping, and price summary.
    - expect: Backpack appears at $29.99.
    - expect: Payment Information and Shipping Information are shown.
    - expect: Item total is $29.99, tax is $2.40, and total is $32.39.
    - expect: Cancel and Finish controls are available.

#### 1.4. Complete order and verify confirmation and cleared cart

**File:** `tests/saucedemo-checkout/order-completion.spec.ts`

**Steps:**
  1. Complete checkout with valid information and select Finish on the overview.
    - expect: The confirmation page displays an order success message and Back Home button.
  2. Select Back Home and open the cart.
    - expect: Products inventory is shown and the cart is empty.

#### 1.5. Reject non-alphanumeric customer name

**File:** `tests/saucedemo-checkout/invalid-data.spec.ts`

**Steps:**
  1. Log in, add a product, proceed to checkout information, and enter !@ in First Name with valid Last Name and Zip/Postal Code.
    - expect: The application should display a validation error and prevent proceeding according to AC5; exploration found SauceDemo currently accepts the value and advances, which should be recorded as a defect rather than hidden.

#### 1.6. Cancel checkout and navigate back to cart

**File:** `tests/saucedemo-checkout/cancellation-navigation.spec.ts`

**Steps:**
  1. Log in, add a product, open cart, select Checkout, and select Cancel on checkout information.
    - expect: User returns to the cart with the item intact.
  2. Start checkout again, enter valid details, continue to overview, and select Cancel.
    - expect: User returns to the products inventory or cart as observed; verify order is not completed and cart item remains.
  3. Use browser Back from checkout information and verify prior page state.
    - expect: Navigation returns to the preceding cart page without losing the item.

#### 1.7. Guard checkout access and verify mobile checkout layout

**File:** `tests/saucedemo-checkout/access-and-mobile.spec.ts`

**Steps:**
  1. While logged out, navigate directly to checkout-step-one.html.
    - expect: User is redirected to login or otherwise prevented from accessing checkout.
  2. Log in, open cart with no items, and attempt to proceed to checkout.
    - expect: Checkout cannot proceed with an empty cart. This expectation is currently not met by the live application.
  3. At a mobile viewport, log in, add an item, and navigate through checkout information and overview.
    - expect: Checkout fields and primary controls remain visible, usable, and do not overlap at mobile width.

## Exploratory Notes

- Successful standard-user login, cart review, checkout overview, order completion, Back Home, and cart clearing were observed.
- The checkout form correctly rejects blank First Name, Last Name, and Postal Code, reporting the missing field. The UI text is `Error: Postal Code is required`.
- The overview displayed Sauce Labs Backpack at $29.99, SauceCard #31337, Free Pony Express Delivery!, tax $2.40, and total $32.39.
- Checkout accepts `!@` as a first name and advances to the overview, contrary to AC5.
- The empty cart still exposes Checkout and opens checkout information, contrary to business rule 3.
- Cancel from checkout information returns to the cart with the item intact. Cancel from the overview returns to products with the cart item retained.
- Logged-out direct navigation to checkout information redirects to the login page.
- Screenshots: `evidence/checkout-overview.png` and `evidence/checkout-confirmation.png`.
- Cross-browser exploration: Cancel from the overview returned to Products in Chromium and Firefox, and to Cart in WebKit; the cart item was retained in all three.
