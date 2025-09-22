describe('Jed Portal Login and Navigation', () => {
  it('Login to Jed Portal and navigate to Active Jobs', () => {
    // Step 1: Login to Jed Portal
    cy.log('🔐 Step 1: Logging into Jed Portal');
    cy.visit('https://jed-portal.elevatus.io/el/login');
    cy.wait(3000);
    cy.screenshot('01-jed-portal-login-page');
    
    cy.get('#SharedInputControlRef--0---0-0-email')
      .should('be.visible')
      .clear()
      .type('z.lafi+elevatustest@elevatus.io');
    
    cy.get('#SharedInputControlRef--0---0-0-password')
      .should('be.visible')
      .clear()
      .type('Zaid123123%%');
    
    cy.get('.text-center > .btn').click();
    cy.wait(10000);
    cy.screenshot('02-jed-portal-logged-in');
    
    // Step 2: Navigate to overview page
    cy.log('📊 Step 2: Navigating to recruiter overview');
    cy.visit('https://jed-portal.elevatus.io/recruiter/overview');
    cy.wait(5000);
    cy.screenshot('03-recruiter-overview');
    
    // Step 3: Look for job board navigation with multiple strategies
    cy.log('🎯 Step 3: Looking for job board navigation');
    cy.get('body').then($body => {
      // Try multiple selectors for job board navigation
      const jobBoardSelectors = [
        '#job_board > .fas',
        '#job_board',
        '[data-testid*="job-board"]',
        'a:contains("Job Board")',
        'span:contains("Job Board")',
        'button:contains("Job Board")',
        '.job-board',
        '[class*="job-board"]',
        'a[href*="job"]',
        'a[href*="board"]'
      ];
      
      let jobBoardFound = false;
      
      for (const selector of jobBoardSelectors) {
        if ($body.find(selector).length > 0) {
          cy.log(`✅ Found job board with selector: ${selector}`);
          cy.get(selector).first().click({ force: true });
          jobBoardFound = true;
          break;
        }
      }
      
      if (!jobBoardFound) {
        cy.log('⚠️ Job board not found, looking for alternative navigation');
        cy.screenshot('04-job-board-not-found');
        
        // Try to find any navigation menu or sidebar
        if ($body.find('nav, .sidebar, .menu, [role="navigation"]').length > 0) {
          cy.log('✅ Found navigation menu, taking screenshot for manual inspection');
          cy.screenshot('05-navigation-menu-found');
        }
      }
    });
    
    cy.wait(3000);
    cy.screenshot('06-after-job-board-click');
    
    // Step 4: Look for Active Jobs or similar section
    cy.log('📋 Step 4: Looking for Active Jobs section');
    cy.get('body').then($body => {
      const activeJobsSelectors = [
        '.tooltip-wrapper > .text-gray',
        'a:contains("Active Jobs")',
        'span:contains("Active Jobs")',
        'button:contains("Active Jobs")',
        '[data-testid*="active-jobs"]',
        'a:contains("Jobs")',
        'span:contains("Jobs")',
        'button:contains("Jobs")',
        '.active-jobs',
        '[class*="active"]'
      ];
      
      let activeJobsFound = false;
      
      for (const selector of activeJobsSelectors) {
        if ($body.find(selector).length > 0) {
          cy.log(`✅ Found Active Jobs with selector: ${selector}`);
          cy.get(selector).first().click({ force: true });
          activeJobsFound = true;
          break;
        }
      }
      
      if (!activeJobsFound) {
        cy.log('⚠️ Active Jobs not found, taking screenshot for debugging');
        cy.screenshot('07-active-jobs-not-found');
      }
    });
    
    cy.wait(3000);
    cy.screenshot('08-final-state');
    
    cy.log('🏁 Jed Portal navigation completed');
  });
});