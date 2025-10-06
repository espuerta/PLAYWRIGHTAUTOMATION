// @ts-check
import { defineConfig, devices } from '@playwright/test';





/**
 * @see https://playwright.dev/docs/test-configuration
 */


//CODE below is a Javascript object
//config is a variable holding all the information required to run the tests right
const config = ({
  testDir: './Assignment', //this line of code here is responsible for what test case to run
  
  // current timeout is 30 seconds, if you want to override it, write the code below
  timeout: 40 * 1000, // This time out applicable to every step

  expect : { // this timeout is exclusively assertions validation
      timeout: 5000,
  },

    reporter : 'html', //this code is if you want a report 
    use: {

      browserName : 'chromium', //this line of code here is for what browser to run
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

      headless : false //this code is for opening the browser, set it to TRUE if you don't want to open your browser when running your tests

  },



});

module.exports = config //this code here is to make the config variable  to be available accross all the files in the project
