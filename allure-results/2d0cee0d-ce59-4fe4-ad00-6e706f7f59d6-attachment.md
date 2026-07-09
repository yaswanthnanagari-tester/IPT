# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test 2\simple.spec.js >> select dropdown options
- Location: e2e\test 2\simple.spec.js:78:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#simple-dropdown option[value="1"]')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Test Automation Central" [ref=e5] [cursor=pointer]:
        - /url: https://testautomationcentral.com/
      - navigation [ref=e6]:
        - link "Demo – Selenium Practice" [ref=e7] [cursor=pointer]:
          - /url: https://testautomationcentral.com/demo
        - link "About" [ref=e8] [cursor=pointer]:
          - /url: https://testautomationcentral.com/about/
        - link "Contact" [ref=e9] [cursor=pointer]:
          - /url: https://testautomationcentral.com/contact/
        - link "Privacy Policy" [ref=e10] [cursor=pointer]:
          - /url: https://testautomationcentral.com/privacy-policy/
  - generic [ref=e11]:
    - complementary [ref=e13]:
      - navigation [ref=e14]:
        - link "Home" [ref=e15] [cursor=pointer]:
          - /url: index.html
        - generic [ref=e16]:
          - button "Forms" [ref=e17] [cursor=pointer]:
            - text: Forms
            - img [ref=e18]
          - generic [ref=e20]:
            - link "Checkboxes (Multiple Selection)" [ref=e21] [cursor=pointer]:
              - /url: checkboxes.html
            - link "Radio Buttons (Single Selection)" [ref=e22] [cursor=pointer]:
              - /url: radiobuttons.html
            - link "Dropdowns" [ref=e23] [cursor=pointer]:
              - /url: dropdown.html
            - link "Textboxes" [ref=e24] [cursor=pointer]:
              - /url: textboxes.html
            - link "Buttons" [ref=e25] [cursor=pointer]:
              - /url: buttons.html
            - link "Links" [ref=e26] [cursor=pointer]:
              - /url: links.html
        - button "Browser Interaction" [ref=e28] [cursor=pointer]:
          - text: Browser Interaction
          - img [ref=e29]
        - button "Dynamic Elements" [ref=e32] [cursor=pointer]:
          - text: Dynamic Elements
          - img [ref=e33]
        - button "User Interaction" [ref=e36] [cursor=pointer]:
          - text: User Interaction
          - img [ref=e37]
        - button "Forms and Validations" [ref=e40] [cursor=pointer]:
          - text: Forms and Validations
          - img [ref=e41]
        - button "Advanced Elements" [ref=e44] [cursor=pointer]:
          - text: Advanced Elements
          - img [ref=e45]
        - button "Miscellaneous" [ref=e48] [cursor=pointer]:
          - text: Miscellaneous
          - img [ref=e49]
        - generic [ref=e51]:
          - button "User Interface Elements" [ref=e52] [cursor=pointer]:
            - text: User Interface Elements
            - img [ref=e53]
          - button "List and Table Interactions" [ref=e56] [cursor=pointer]:
            - text: List and Table Interactions
            - img [ref=e57]
          - button "Media Interactions" [ref=e59] [cursor=pointer]:
            - text: Media Interactions
            - img [ref=e60]
          - button "Advanced Elements" [ref=e62] [cursor=pointer]:
            - text: Advanced Elements
            - img [ref=e63]
    - main [ref=e64]:
      - generic [ref=e65]:
        - insertion [ref=e67]:
          - iframe [ref=e69]:
            - generic [active] [ref=f3e1]:
              - generic [ref=f3e6]:
                - link [ref=f3e7] [cursor=pointer]:
                  - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=9&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                  - img [ref=f3e8]
                - generic [ref=f3e10]:
                  - generic [ref=f3e13]:
                    - link "Trusted by institutions" [ref=f3e17] [cursor=pointer]:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=0&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                    - link "Zero setup or maintenance costs. Pricing starts at 0.5%." [ref=f3e21] [cursor=pointer]:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=7&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                  - generic [ref=f3e24]:
                    - link:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                    - link "Zoho" [ref=f3e26] [cursor=pointer]:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=1&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                    - link "Open" [ref=f3e28] [cursor=pointer]:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                    - link [ref=f3e29] [cursor=pointer]:
                      - /url: https://adclick.g.doubleclick.net/aclk?sa=l&ai=CBL4m9WVPapHMIYWH29gPqNvaWLPd9KWIAZ2EnueyFdrZHhABINzKjSRg5ZLog9gOoAGFsNXJP8gBCakCEvanR-eARj6oAwHIA8sEqgT5AU_QlIt4GiEvdyG-ma-rAeCD0AHH44WYLTfYATXPabBNwnIfyv9dhEkDxbt-6mRzIX4ffV-WboSwAxDzgCIoK5YDysdj3tRAP8696f4EcB_vyWpDKukNC12lQ0_qzskXxFlkjTTuItq9cy2tv8SXhr1zohHjduoyDGSePIbGdpoNmfK0Dp_o9wnmyTUUUdty1cW-evKIdrmi4nV-V3C0L4YZ3n2bp_ggMZZXrcr3cSd2nn6-TIUtr9V6W1du9OljGsQ-hnoIAvSq3tSaeKVPIRNGGw7jXYm3uhzIWGZWJ1R1hlugK-N9QbPvwArpMASmik0t1AzBixyavcAEmtDR3N8FiAXW9YiVWKAGLoAHheilqRqoB6fMsQKoB-LYsQKoB6a-G6gHzM6xAqgH89EbqAeW2BuoB6qbsQKoB47OG6gHk9gbqAfw4BuoB-6WsQKoB_6esQKoB6--sQKoB9XJG6gH2baxAqgHmgaoB_-esQKoB9-fsQKoB_jCsQKoB_vCsQLYBwDSCDMIgGEQARifAzIIioKAgICAgAg6D4BAgMCAgICAqIACqIOAEEi9_cE6WNHdlqygxZUDYAGxCT3CxW_emrkngAoBmAsByAsBgAwBogwDkAEBqg0CSU7IDQHqDRMI4p6YrKDFlQMVhcMWBR2orRYL8A0CiA4J2BMC0BUBmBYByhYCCgD4FgGAFwGyFwQYAVAGuhcCOAGyGAkSAu1OGC4iAQDQGAHCGQIIAQ&ae=1&gclid=EAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE&num=1&cid=CAQSoAIAEQoqgZ_3VmndXUem33BpFWEPQdIEZzMWfaROZTD4ckrcQZlhZ7M8VpF9mo4LfjNX1cXV8ytsjonNx0DdbB3xVWd2szbygCb-oVVUZzu9bxEB_m7m3NUTWlyaZqo8VmT8pY6yZgnmHsUUvE_bU9Uwll9C_qXV7WJWvN_-DfimKopEXtZH4FSADwEqoJscW54hLrbsjACZoQnpAouR8rXQnaBfoepnO5AA9_ES4a45vA7L_sznLRFZwMdA9HtgWkxBaPMfNKyNTZ838ef7alMcBeBNZ06rrYwJcXG0HJDiQe-y6eAKheHfKRR2gfhhEUpfzdE9rnZFwa4xxmRVDeJhx6GmgjTS118I_xPjvihpvwtg_1TIAZI0IZr1seNfhSEYAQ&sig=AOD64_3jHnfPNzAvhw1bomOJDwPU6Ll-Ng&client=ca-pub-9397870884374406&rf=1&nb=8&adurl=https://www.zoho.com/in/payments/industry/education/%3Fnetwork%3Dd%26device%3Dc%26keyword%3D%26campaignid%3D23666506454%26creative%3D800998844374%26matchtype%3D%26adposition%3D%26placement%3Dtestautomationcentral.com%26adgroup%3D197494335514%26targetid%3D%26gad_source%3D5%26gad_campaignid%3D23666506454%26gclid%3DEAIaIQobChMI0ZqYrKDFlQMVhcMWBR2orRYLEAEYASAAEgJJXfD_BwE
                      - generic [ref=f3e31]:
                        - img [ref=f3e32]
                        - img [ref=f3e34]
              - img [ref=f3e42] [cursor=pointer]
              - button [ref=f3e44] [cursor=pointer]:
                - img [ref=f3e45]
              - iframe
        - heading "Dropdowns" [level=2] [ref=e70]
        - generic [ref=e71]:
          - button "Simple Dropdown" [ref=e72] [cursor=pointer]
          - button "Styled Dropdown" [ref=e73] [cursor=pointer]
          - button "Multi-Select" [ref=e74] [cursor=pointer]
          - button "Grouped Dropdown" [ref=e75] [cursor=pointer]
          - button "Dependent Dropdowns" [ref=e76] [cursor=pointer]
        - generic [ref=e77]:
          - heading "Simple Dropdown" [level=3] [ref=e78]
          - combobox [active] [ref=e79]:
            - option "Option 1" [selected]
            - option "Option 2"
            - option "Option 3"
  - insertion [ref=e81]:
    - generic [ref=e84]:
      - heading "These are topics related to the article that might interest you" [level=2] [ref=e86]: Discover more
      - link "Development Tools" [ref=e87] [cursor=pointer]:
        - generic "Development Tools" [ref=e88]
        - img [ref=e90]
      - link "Web Design & Development" [ref=e92] [cursor=pointer]:
        - generic "Web Design & Development" [ref=e93]
        - img [ref=e95]
      - link "Web Apps & Online Tools" [ref=e97] [cursor=pointer]:
        - generic "Web Apps & Online Tools" [ref=e98]
        - img [ref=e100]
```

# Test source

```ts
  1  | // use this xpath and select option 1 & 3 //div[@class="tabs flex flex-wrap border-b mb-4"]/descendant::button[@data-target="simple-dropdown"]/following::div[@id="simple-dropdown"]//option
  2  | 
  3  | // import { test, expect } from '@playwright/test';
  4  | // test('launch a url', async ({ page }) => {
  5  | //     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
  6  | //     await page.waitForLoadState('domcontentloaded');
  7  | //     await page.locator('button[data-target="simple-dropdown"]').click();
  8  | //     // Use selectOption on the underlying <select> to avoid click issues on option elements
  9  | //     await page.selectOption('#simple-dropdown', { index: 1 });
  10 | //     await page.selectOption('#simple-dropdown', { index: 2 });
  11 | 
  12 | // });
  13 | 
  14 | 
  15 | 
  16 | // import { test, expect } from '@playwright/test';
  17 | 
  18 | // test('select dropdown options', async ({ page }) => {
  19 | //     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
  20 | 
  21 |     
  22 | //     // Click the "Simple Dropdown" tab first if needed
  23 | //     await page.locator('button[data-target="simple-dropdown"]').click();
  24 | //     await page.pause(); // Opens Playwright Inspector
  25 | //     // Method 1: Select by value
  26 | //     await page.locator('#simple-dropdown select').selectOption('1'); // selects option with value="1"
  27 |     
  28 | //     // Method 2: Select by visible text
  29 | //     await page.locator('#simple-dropdown select').selectOption({ label: 'Option 3' });
  30 |     
  31 | //     // Method 3: Select by index 
  32 | //     await page.locator('#simple-dropdown select').selectOption({ index: 2 }); // 3rd option, 0-based
  33 |     
  34 | //     // Verify selection
  35 | //     await expect(page.locator('#simple-dropdown select')).toHaveValue('3');
  36 | // });
  37 | 
  38 | // import { test, expect } from '@playwright/test';
  39 | 
  40 | // test('select dropdown options', async ({ page }) => {
  41 | //     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
  42 |     
  43 | //     // 1. Click the "Simple Dropdown" tab
  44 | //     await page.locator('button[data-target="simple-dropdown"]').click();
  45 |     
  46 | //     // 2. Click the dropdown to open it
  47 | //     await page.locator('#simple-dropdown button.dropdown-toggle').click();
  48 |     
  49 | //     // 3. Click the option you want
  50 | //     await page.locator('#simple-dropdown .dropdown-menu >> text=Option 1').click();
  51 |     
  52 | //     // Verify the button text changed
  53 | //     await expect(page.locator('#simple-dropdown button.dropdown-toggle')).toContainText('Option 1');
  54 | // });
  55 | 
  56 | 
  57 | // import {test} from '@playwright/test';
  58 | 
  59 | // test('select dropdown options', async ({ page }) => {
  60 | //     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
  61 |     
  62 | //     // 1. Click the "Simple Dropdown" tab
  63 | //     await page.locator('button[data-target="simple-dropdown"]').click();
  64 |     
  65 | //     // 2. Click the dropdown to open it
  66 | //     await page.locator('#simple-dropdown button.dropdown-toggle').click();
  67 |     
  68 | //     // 3. Click the option you want
  69 | //     await page.locator('#simple-dropdown .dropdown-menu >> text=Option 1').click();
  70 |     
  71 | //     // Verify the button text changed
  72 | //     await expect(page.locator('#simple-dropdown button.dropdown-toggle')).toContainText('Option 1');
  73 | // });
  74 | 
  75 | 
  76 | import { test, expect } from '@playwright/test';
  77 | 
  78 | test('select dropdown options', async ({ page }) => {
  79 |     await page.goto('https://testautomationcentral.com/demo/dropdown.html');
  80 |     
  81 |     // 1. Click the "Simple Dropdown" tab
  82 |     await page.getByRole('button', { name: 'Simple Dropdown' }).click();
  83 |     
  84 |     // 2. Click the dropdown to open it - this site uses select tag actually
  85 |     const dropdown = page.locator('#simple-dropdown');
  86 |     await dropdown.click();
  87 |     
  88 |     // 3. Click the option
> 89 |     await page.locator('#simple-dropdown option[value="1"]').click();
     |                                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  90 |     
  91 |     // Verify
  92 |     await expect(dropdown).toHaveValue('1');
  93 | });
```