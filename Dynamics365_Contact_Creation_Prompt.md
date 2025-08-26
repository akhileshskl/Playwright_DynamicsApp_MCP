# Dynamics 365 Contact Creation Automation Framework

Create a comprehensive Playwright TypeScript automation framework for Dynamics 365 Customer Service that handles contact creation workflow with authentication and validation.

## Framework Requirements

### Environment Configuration & Authentication

**Environment Setup:**
- `.env` file configuration with environment variables for URL, credentials, and settings
- Support for multiple environments (DEV, TEST, PROD) with environment-specific configurations
- Secure credential management with dotenv integration
- Configurable timeouts and retry settings per environment

```
.env file structure:
DY_URL=https://yourorg.crm.dynamics.com
DY_USERNAME=your.username@domain.com
DY_PASSWORD=your_secure_password
TEST_TIMEOUT=30000
BROWSER_HEADLESS=false
SCREENSHOT_ON_FAILURE=true
```

**Authentication System:**
- Automated Microsoft/Azure AD login with username/password authentication
- Multi-factor authentication handling where applicable
- Session persistence and storage state management
- Login failure detection and retry mechanisms
- Post-login navigation verification and dashboard detection

### Contact Creation Workflow

**Contact Creation Process:**
- Environment-based authentication and navigation to Contacts section
- Navigation to "My Active Contacts" page through left navigation panel under Customers
- Comprehensive popup and dialog management (Copilot suggestions, form assistants, teaching bubbles)
- Contact form creation via "+ New" button detection and interaction
- Required field population with dynamic data generation:
  - First Name with unique timestamp-based values
  - Last Name with randomized suffix for uniqueness
  - Mobile Phone with valid format (e.g., +1-XXX-XXX-XXXX)
  - Email with auto-generated unique addresses (firstname.lastname@testdomain.com)
- Form completion with robust save functionality and validation
- Timeline panel activation verification and contact header validation
- Navigation back to contact list view with proper page load verification
- Search filter-based validation using "Filter by keyword" functionality
- Contact data persistence verification in "My Active Contacts" grid

### Technical Implementation

**Environment Management:**
- Environment variable validation and error handling
- Support for different Dynamics 365 environments and configurations
- Secure credential handling with proper encryption considerations
- Configuration loading with dotenv and environment-specific overrides

**Authentication Implementation:**
- Microsoft login page detection and interaction
- Username and password field identification with multiple selector strategies
- "Next" and "Sign in" button handling with proper wait conditions
- Session state persistence using Playwright's storage state
- Login verification through dashboard or main page detection

**Robust Element Handling:**
- Multi-tier selector strategies using data attributes, ARIA labels, roles, and CSS selectors
- Force-click capabilities for intercepted elements with retry mechanisms
- Comprehensive popup and dialog management (Copilot, AI suggestions, teaching bubbles)
- Form assistant and mailto link prevention with event listeners
- Dynamic element waiting with multiple fallback strategies
- Navigation panel detection and Customers section expansion handling

### Framework Architecture

**Required Project Structure:**
```
/MCP
  /pages
    - loginPage.ts (Authentication handling)
    - contactPage.ts (Contact creation and management methods)
    - navigationPage.ts (Left navigation and menu handling)
  /spec
    - contactCreation.spec.ts (Contact creation test suite)
    - contactValidation.spec.ts (Contact search and validation)
  /storage-state
    - Authentication session persistence
  /test-data
    - contactData.json (Contact test data templates)
  .env (Environment configuration)
```

### Contact Form Field Management

**Required Field Handling:**
- **First Name Field**: Dynamic generation with timestamp uniqueness
- **Last Name Field**: Randomized surnames with validation patterns
- **Mobile Phone Field**: Format validation and international number support
- **Email Field**: Unique email generation with domain validation
- **Save Button**: Multiple selector strategies and success confirmation
- **Timeline Panel**: Activation detection and verification methods
- **Contact Header**: Full name display validation and formatting checks

**Optional Field Support:**
- Additional contact fields (Job Title, Company, Address)
- Extensible field mapping for future requirements
- Custom field detection and handling capabilities

### Expected Behavior

**Authentication Test Foundation:**
- Automatic environment variable loading and validation
- Microsoft login page detection and successful authentication
- Dynamics 365 Customer Service hub navigation and verification
- 30-60 second authentication completion with reliable session establishment

**Contact Creation Test:**
- Complete automated contact creation from login to validation
- Customers → Contacts navigation with proper section detection
- "+ New" button interaction and form opening verification
- Dynamic contact data generation with uniqueness guarantees
- Form completion with all required fields and save operation
- Timeline panel activation and contact header validation
- Navigation back to list view with search functionality testing
- Filter-based contact search and data validation in grid
- 3-4 minute execution with 100% success rate and detailed logging

**Contact Validation Test:**
- Search functionality testing with multiple criteria
- Grid data validation for Full Name and Email fields
- Contact presence verification in "My Active Contacts" list
- Data integrity checks and field formatting validation
- Assert test pass/fail based on successful presence and correctness

### Data Generation Strategies

**Dynamic Contact Data:**
- Timestamp-based unique identifiers for contact names
- Random phone number generation with valid formatting
- Email address creation with domain validation
- Contact data persistence for cross-test validation
- Test data cleanup and management strategies

### Quality Standards

**Reliability Features:**
- Network timeout handling with configurable retry mechanisms
- Clean data extraction without duplication artifacts
- Direct URL navigation fallbacks for robust page access
- Comprehensive error logging with timestamped debug information
- Contact creation status verification with multiple checkpoints

**Security Considerations:**
- Secure environment variable handling with .env file protection
- Credential encryption and secure storage practices
- Prevention of credential exposure in logs and screenshots
- Test data anonymization and cleanup procedures

**Performance Optimization:**
- Efficient navigation patterns with minimal page loads
- Smart waiting strategies for form rendering and data persistence
- Parallel test execution support with isolated data sets
- Resource cleanup and browser state management

Generate a complete, production-ready contact creation automation framework with enterprise reliability standards and comprehensive error recovery mechanisms.
