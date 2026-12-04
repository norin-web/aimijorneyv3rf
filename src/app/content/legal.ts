export type LegalBlock = { type: "heading" | "subheading" | "paragraph"; text: string } | { type: "list"; items: string[] };
export const legal: Record<"privacy" | "terms", { title: string; blocks: LegalBlock[] }> = {
  "terms": {
    "title": "Terms of Use",
    "blocks": [
      {
        "type": "paragraph",
        "text": "For the Midjourney mobile application (the “App”)"
      },
      {
        "type": "paragraph",
        "text": "Operator: Laura Frank"
      },
      {
        "type": "paragraph",
        "text": "PLEASE READ These Terms govern your use of the App, including AI image generation, image transformation, prompt enhancement and paid features. Purchases are processed through Apple."
      },
      {
        "type": "heading",
        "text": "1. Operator and acceptance"
      },
      {
        "type": "paragraph",
        "text": "These Terms of Use (“Terms”) form an agreement between you and Laura Frank (“we”, “us”, “our” or “Operator”), the developer and operator of the App. They govern your download of, access to and use of the App and its related features."
      },
      {
        "type": "paragraph",
        "text": "By accessing or using the App, you agree to these Terms. Our Privacy Policy separately describes how information is processed in connection with the App. If you do not agree to these Terms, do not use the App."
      },
      {
        "type": "paragraph",
        "text": "Any mandatory rights granted to you under applicable consumer protection, privacy or other laws remain unaffected."
      },
      {
        "type": "heading",
        "text": "2. Eligibility and age requirements"
      },
      {
        "type": "paragraph",
        "text": "You must meet the applicable minimum age requirements for using the App and its features."
      },
      {
        "type": "paragraph",
        "text": "If you have not reached the age of legal majority in your jurisdiction, you must obtain permission from a parent or legal guardian where required by applicable law."
      },
      {
        "type": "paragraph",
        "text": "You must not use the App in circumstances where such use is prohibited by law."
      },
      {
        "type": "heading",
        "text": "3. Service description"
      },
      {
        "type": "paragraph",
        "text": "The App provides artificial intelligence-powered creative tools that may include:"
      },
      {
        "type": "list",
        "items": [
          "AI image generation from text descriptions.",
          "AI-powered transformation of existing photographs and images.",
          "AI-assisted prompt enhancement.",
          "Image enhancement and upscaling.",
          "Access to previous creations through a local generation history.",
          "Saving, downloading and sharing generated images."
        ]
      },
      {
        "type": "paragraph",
        "text": "The App uses third-party artificial intelligence technologies, including image generation and processing services provided through fal.ai and text-based assistance provided through OpenAI."
      },
      {
        "type": "paragraph",
        "text": "We may update, replace or modify supported AI models, features, technical configurations and usage limits as the App develops. Availability, processing times and output quality may vary."
      },
      {
        "type": "heading",
        "text": "4. Limited license to use the App"
      },
      {
        "type": "paragraph",
        "text": "Subject to these Terms, we grant you a personal, limited, non-exclusive, non-transferable and revocable license to download and use the App on devices you own or control, in accordance with applicable Apple usage rules."
      },
      {
        "type": "paragraph",
        "text": "The App is licensed to you, not sold."
      },
      {
        "type": "paragraph",
        "text": "You may not copy, modify, reverse engineer, distribute, sublicense or commercially exploit the App itself, except to the extent permitted by applicable law or with our prior written permission."
      },
      {
        "type": "heading",
        "text": "5. Your inputs, images and generated content"
      },
      {
        "type": "paragraph",
        "text": "You retain any rights you already hold in text prompts, photographs, reference images and other materials that you submit through the App (“Inputs”)."
      },
      {
        "type": "paragraph",
        "text": "You confirm that you have the necessary rights, licenses and permissions to submit your Inputs for AI processing. Where your Inputs contain images of identifiable individuals, you are responsible for obtaining any permissions or consent required by applicable law."
      },
      {
        "type": "paragraph",
        "text": "You must not submit materials that infringe intellectual property, privacy, publicity or other third-party rights."
      },
      {
        "type": "paragraph",
        "text": "When you request an AI-powered feature, the relevant Inputs are transmitted to the applicable AI service for processing, as described in our Privacy Policy and subject to any required permissions or consent."
      },
      {
        "type": "paragraph",
        "text": "Generated images and other AI-produced results (“Outputs”) are created algorithmically. Rights in Outputs depend on applicable law and relevant third-party service terms."
      },
      {
        "type": "paragraph",
        "text": "We do not guarantee that Outputs are original, exclusive, eligible for copyright protection or free from third-party claims. Similar or identical Outputs may be generated for other users."
      },
      {
        "type": "paragraph",
        "text": "You are responsible for reviewing Outputs before using, publishing, distributing or sharing them and for obtaining any additional permissions required for your intended use."
      },
      {
        "type": "heading",
        "text": "6. AI generation and prompt assistance"
      },
      {
        "type": "paragraph",
        "text": "The App uses artificial intelligence to generate, transform, enhance and process visual content based on user-provided instructions and reference materials."
      },
      {
        "type": "paragraph",
        "text": "AI-assisted prompt enhancement may involve transmitting your text instructions to a third-party AI provider to improve or refine the requested generation."
      },
      {
        "type": "paragraph",
        "text": "AI-generated results may be inaccurate, incomplete, unexpected or unsuitable for a particular purpose. The App does not guarantee that a generated image will accurately reflect your instructions or expectations."
      },
      {
        "type": "paragraph",
        "text": "AI-generated content should not be relied upon as professional, legal, medical, financial or safety advice."
      },
      {
        "type": "paragraph",
        "text": "You are responsible for determining whether any Output is appropriate for your intended purpose."
      },
      {
        "type": "heading",
        "text": "7. Prohibited conduct and content"
      },
      {
        "type": "paragraph",
        "text": "You must use the App lawfully and responsibly."
      },
      {
        "type": "paragraph",
        "text": "You must not use, attempt to use or deliberately circumvent the App or its safeguards to:"
      },
      {
        "type": "list",
        "items": [
          "Create, request or distribute child sexual abuse material, sexually exploitative material, pornographic or sexually explicit content.",
          "Generate non-consensual intimate imagery or unlawfully exploit another person's appearance or identity.",
          "Engage in deceptive impersonation, fraud, harassment, discrimination or violations of privacy.",
          "Infringe copyright, trademark, publicity or other intellectual property rights.",
          "Promote unlawful violence, exploitation, hate or dangerous wrongdoing.",
          "Submit content that violates applicable law or relevant AI-provider requirements.",
          "Attempt unauthorized access, interfere with service operation, abuse technical limits or bypass protective measures and purchase controls."
        ]
      },
      {
        "type": "paragraph",
        "text": "AI providers may restrict certain requests, refuse to generate content or apply their own content moderation and safety measures."
      },
      {
        "type": "paragraph",
        "text": "No automated filtering system is guaranteed to identify every inappropriate request or Output."
      },
      {
        "type": "paragraph",
        "text": "We may restrict access to features where reasonably necessary to prevent misuse, protect users or comply with applicable legal and third-party requirements."
      },
      {
        "type": "heading",
        "text": "8. Subscriptions, purchases and billing"
      },
      {
        "type": "paragraph",
        "text": "Certain features of the App may require a paid subscription or another available purchase option."
      },
      {
        "type": "paragraph",
        "text": "Purchases and subscriptions are processed through Apple In-App Purchase. Subscription status and access to paid features may be managed with the assistance of Apphud."
      },
      {
        "type": "paragraph",
        "text": "The applicable subscription period, price, included features, renewal conditions and any available promotional or trial offers are displayed before purchase."
      },
      {
        "type": "paragraph",
        "text": "Auto-renewable subscriptions renew automatically unless canceled in accordance with Apple's subscription management requirements."
      },
      {
        "type": "paragraph",
        "text": "Where a free trial or introductory offer is available, the applicable eligibility requirements, duration and conversion to a paid subscription are disclosed before the transaction is confirmed."
      },
      {
        "type": "paragraph",
        "text": "You may manage or cancel subscriptions through your Apple Account settings."
      },
      {
        "type": "paragraph",
        "text": "Uninstalling the App does not automatically cancel an active subscription."
      },
      {
        "type": "paragraph",
        "text": "Payments, billing, cancellations and refund requests are handled in accordance with Apple's applicable policies and mandatory consumer protection laws."
      },
      {
        "type": "paragraph",
        "text": "We do not receive your full payment-card details."
      },
      {
        "type": "heading",
        "text": "9. Local storage, privacy and sharing"
      },
      {
        "type": "paragraph",
        "text": "Generation history, reference materials and generated images may be stored locally on your device."
      },
      {
        "type": "paragraph",
        "text": "The Operator does not maintain a dedicated server-side storage system for your generation history, prompts or generated images. However, AI-powered functionality requires processing by external AI service providers."
      },
      {
        "type": "paragraph",
        "text": "Local storage does not mean that all information is processed exclusively on your device."
      },
      {
        "type": "paragraph",
        "text": "Removing the App generally removes locally stored application files. Images previously exported to your photo library or another application may remain available separately."
      },
      {
        "type": "paragraph",
        "text": "Deleting local content does not necessarily remove information already processed or retained by third-party service providers."
      },
      {
        "type": "paragraph",
        "text": "When you choose to save, export or share generated content, you are responsible for how that content is subsequently used or distributed."
      },
      {
        "type": "paragraph",
        "text": "Additional information about data processing is provided in our Privacy Policy."
      },
      {
        "type": "heading",
        "text": "10. Brand authorization and intellectual property"
      },
      {
        "type": "paragraph",
        "text": "The Midjourney brand is used in connection with the App pursuant to a signed brand authorization and trademark license agreement."
      },
      {
        "type": "paragraph",
        "text": "The authorization permits use of the relevant brand elements to the extent provided by that agreement. It does not transfer ownership of the Midjourney trademark or other protected brand assets to the Operator or App users."
      },
      {
        "type": "paragraph",
        "text": "The App is independently developed, operated and supported by Laura Frank."
      },
      {
        "type": "paragraph",
        "text": "Brand authorization does not, by itself, establish that the trademark owner operates, maintains, supports or guarantees the App or its AI-powered functionality."
      },
      {
        "type": "paragraph",
        "text": "Except for user-provided Inputs and Outputs to the extent permitted by applicable law, the App, its original software, interface, design, text and other protected materials are owned by or licensed to the Operator or their respective rights holders."
      },
      {
        "type": "paragraph",
        "text": "All rights not expressly granted under these Terms are reserved."
      },
      {
        "type": "heading",
        "text": "11. Third-party services"
      },
      {
        "type": "paragraph",
        "text": "The App relies on external technologies, services and operating-system functionality, including:"
      },
      {
        "type": "list",
        "items": [
          "fal.ai for AI image generation and image processing.",
          "OpenAI for AI-assisted prompt enhancement.",
          "Apphud for purchase and subscription management.",
          "Apple for application distribution, purchases and operating-system functionality."
        ]
      },
      {
        "type": "paragraph",
        "text": "Third-party providers may impose their own technical limitations, acceptable-use requirements, privacy practices and service conditions."
      },
      {
        "type": "paragraph",
        "text": "Changes to third-party services, model availability, technical infrastructure or provider policies may affect the availability and operation of certain App features."
      },
      {
        "type": "paragraph",
        "text": "The Operator does not directly control third-party infrastructure or independently determine all third-party data retention practices."
      },
      {
        "type": "heading",
        "text": "12. Availability, safety and warranties"
      },
      {
        "type": "paragraph",
        "text": "We aim to keep the App available and functional but do not guarantee uninterrupted access, specific processing times, image resolution, generation quality or compatibility with every device."
      },
      {
        "type": "paragraph",
        "text": "To the maximum extent permitted by applicable law, the App and its AI-powered features are provided on an “as is” and “as available” basis."
      },
      {
        "type": "paragraph",
        "text": "We do not guarantee that generated content will meet your expectations or be suitable for a specific purpose."
      },
      {
        "type": "paragraph",
        "text": "Nothing in these Terms excludes warranties, remedies or consumer protections that cannot lawfully be excluded."
      },
      {
        "type": "heading",
        "text": "13. Limitation of liability"
      },
      {
        "type": "paragraph",
        "text": "To the extent permitted by applicable law, the Operator is not liable for indirect or consequential losses, loss of anticipated profits or losses arising from:"
      },
      {
        "type": "list",
        "items": [
          "Reliance on inaccurate or unsuitable AI-generated content.",
          "Unlawful or unauthorized user Inputs.",
          "Improper use or distribution of generated content.",
          "Interruptions or failures involving third-party services.",
          "User-controlled sharing or export decisions."
        ]
      },
      {
        "type": "paragraph",
        "text": "These limitations do not apply to liability that cannot lawfully be excluded or restricted, including mandatory consumer protections and liability for intentional misconduct or gross negligence where applicable."
      },
      {
        "type": "paragraph",
        "text": "Your mandatory statutory rights take precedence over any conflicting provision of these Terms."
      },
      {
        "type": "heading",
        "text": "14. Suspension and termination"
      },
      {
        "type": "paragraph",
        "text": "You may stop using the App at any time."
      },
      {
        "type": "paragraph",
        "text": "Any active subscription must be managed or canceled separately through your Apple Account."
      },
      {
        "type": "paragraph",
        "text": "We may restrict, suspend, modify or discontinue certain features where reasonably necessary for safety, legal compliance, misuse prevention, technical changes or changes to third-party service availability."
      },
      {
        "type": "paragraph",
        "text": "Such actions remain subject to applicable law and any mandatory rights relating to paid services."
      },
      {
        "type": "heading",
        "text": "15. Changes to these Terms"
      },
      {
        "type": "paragraph",
        "text": "We may update these Terms to reflect changes in App functionality, applicable law, third-party services or business practices."
      },
      {
        "type": "paragraph",
        "text": "The latest version will be made available through the App or its associated legal information page."
      },
      {
        "type": "paragraph",
        "text": "Where required by applicable law, we will provide appropriate notice of material changes or obtain additional consent."
      },
      {
        "type": "paragraph",
        "text": "Continued use of the App following an effective update constitutes acceptance only to the extent permitted by applicable law."
      },
      {
        "type": "heading",
        "text": "16. Applicable law and consumer rights"
      },
      {
        "type": "paragraph",
        "text": "These Terms are subject to applicable law and do not deprive you of mandatory consumer protections available in your country of residence."
      },
      {
        "type": "paragraph",
        "text": "Any dispute arising from your use of the App will be handled by the courts or other competent authorities having jurisdiction under applicable law."
      },
      {
        "type": "paragraph",
        "text": "We encourage you to contact us first so that we can attempt to resolve concerns directly."
      },
      {
        "type": "heading",
        "text": "17. Apple-related terms"
      },
      {
        "type": "paragraph",
        "text": "These Terms are concluded between you and Laura Frank, not Apple."
      },
      {
        "type": "paragraph",
        "text": "Apple is not responsible for the App or its content and has no obligation to provide maintenance or support services for the App."
      },
      {
        "type": "paragraph",
        "text": "The Operator is responsible for applicable obligations concerning the App, including product-related claims, regulatory compliance and third-party intellectual property claims."
      },
      {
        "type": "paragraph",
        "text": "If the App fails to conform to an applicable warranty, you may notify Apple, and Apple may refund the purchase price of the App, if applicable. To the maximum extent permitted by law, Apple has no other warranty obligation concerning the App."
      },
      {
        "type": "paragraph",
        "text": "You represent that you are not located in a country subject to a United States government embargo or designated as a terrorist-supporting country and that you are not listed on any applicable United States government list of prohibited or restricted parties."
      },
      {
        "type": "paragraph",
        "text": "You agree to comply with applicable Apple usage rules and relevant third-party terms when using the App."
      },
      {
        "type": "paragraph",
        "text": "Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce the applicable provisions against you."
      },
      {
        "type": "heading",
        "text": "18. Contact"
      },
      {
        "type": "paragraph",
        "text": "For questions regarding these Terms, the App or its related services, please contact:"
      },
      {
        "type": "paragraph",
        "text": "Operator: Laura Frank"
      },
      {
        "type": "paragraph",
        "text": "Application: Midjourney"
      },
      {
        "type": "paragraph",
        "text": "Support and legal inquiries: laura@frankapp.click"
      }
    ]
  },
  "privacy": {
    "title": "Privacy Policy",
    "blocks": [
      {
        "type": "paragraph",
        "text": "For the Midjourney mobile application (the “App”)"
      },
      {
        "type": "paragraph",
        "text": "Operator: Laura Frank"
      },
      {
        "type": "paragraph",
        "text": "PLEASE READ This Privacy Policy explains how information is processed when you use the App, including when you submit text prompts and images to third-party artificial intelligence services."
      },
      {
        "type": "heading",
        "text": "1. Introduction and data controller"
      },
      {
        "type": "paragraph",
        "text": "This Privacy Policy describes how Laura Frank (“we”, “us”, “our” or “Operator”) processes information in connection with the Midjourney mobile application."
      },
      {
        "type": "paragraph",
        "text": "The App provides AI-powered image generation, image transformation, prompt enhancement and related creative functionality."
      },
      {
        "type": "paragraph",
        "text": "We are responsible for personal data processing that we determine in connection with the operation of the App, to the extent applicable under relevant data protection laws."
      },
      {
        "type": "paragraph",
        "text": "Third-party service providers may also process information under their own privacy policies and applicable legal obligations."
      },
      {
        "type": "heading",
        "text": "2. Information processed through the App"
      },
      {
        "type": "paragraph",
        "text": "Depending on the features you use, the following categories of information may be processed."
      },
      {
        "type": "subheading",
        "text": "2.1. User-provided content"
      },
      {
        "type": "paragraph",
        "text": "When you use AI-powered features, you may provide:"
      },
      {
        "type": "list",
        "items": [
          "Text prompts and creative descriptions.",
          "Instructions for image generation or transformation.",
          "Photographs and reference images selected from your device.",
          "Photographs captured using your device camera.",
          "Other information voluntarily included in your generation requests."
        ]
      },
      {
        "type": "paragraph",
        "text": "Such content is processed to provide the functionality you request."
      },
      {
        "type": "paragraph",
        "text": "Text prompts and images may contain personal information depending on the materials you choose to submit."
      },
      {
        "type": "paragraph",
        "text": "You should avoid submitting sensitive or confidential personal information unless its processing is necessary, lawful and appropriate for your intended use."
      },
      {
        "type": "subheading",
        "text": "2.2. Generated content"
      },
      {
        "type": "paragraph",
        "text": "The App processes AI-generated images, enhanced images and other results produced in response to your requests."
      },
      {
        "type": "paragraph",
        "text": "Generated content and associated generation history may be stored locally on your device to provide access to previous creations."
      },
      {
        "type": "subheading",
        "text": "2.3. Purchase and subscription information"
      },
      {
        "type": "paragraph",
        "text": "When you purchase a subscription or access a paid feature, Apple processes the relevant payment transaction."
      },
      {
        "type": "paragraph",
        "text": "Apphud may process purchase-related information necessary to manage subscription status, validate transactions and provide access to purchased features."
      },
      {
        "type": "paragraph",
        "text": "Such information may include transaction identifiers, subscription status, product identifiers, purchase history and technical identifiers associated with purchase management."
      },
      {
        "type": "paragraph",
        "text": "The Operator does not receive your full payment-card details."
      },
      {
        "type": "subheading",
        "text": "2.4. Technical and operational information"
      },
      {
        "type": "paragraph",
        "text": "Technical information may be processed where necessary to establish network connections, communicate with external services, maintain security and provide requested functionality."
      },
      {
        "type": "paragraph",
        "text": "Third-party providers may process information such as IP addresses, request metadata, technical identifiers and operational information associated with their services."
      },
      {
        "type": "subheading",
        "text": "2.5. Support communications"
      },
      {
        "type": "paragraph",
        "text": "If you contact us directly, we may receive your email address, the contents of your message and any additional information you voluntarily provide."
      },
      {
        "type": "paragraph",
        "text": "This information is used to respond to your request, provide support and resolve relevant issues."
      },
      {
        "type": "heading",
        "text": "3. Purposes of information processing"
      },
      {
        "type": "paragraph",
        "text": "Information may be processed for the following purposes:"
      },
      {
        "type": "list",
        "items": [
          "Providing AI image generation and transformation.",
          "Enhancing or refining text prompts.",
          "Processing reference images and generating visual results.",
          "Displaying and maintaining locally stored generation history.",
          "Saving and exporting generated content.",
          "Managing subscriptions, purchases and access to paid features.",
          "Maintaining the functionality, security and reliability of the App.",
          "Responding to support requests.",
          "Preventing misuse and complying with applicable legal obligations."
        ]
      },
      {
        "type": "paragraph",
        "text": "We do not sell personal information to advertisers."
      },
      {
        "type": "heading",
        "text": "4. Third-party artificial intelligence services"
      },
      {
        "type": "paragraph",
        "text": "The App uses external artificial intelligence services to provide generation, processing and prompt enhancement functionality."
      },
      {
        "type": "paragraph",
        "text": "AI-powered requests may require transmitting relevant user-provided content to these services."
      },
      {
        "type": "subheading",
        "text": "4.1. fal.ai"
      },
      {
        "type": "paragraph",
        "text": "The App uses fal.ai for AI image generation, image transformation and enhancement functionality."
      },
      {
        "type": "paragraph",
        "text": "Supported technologies may include FLUX.2 and Clarity Upscaler, as well as other compatible models or processing services that may be introduced or replaced over time."
      },
      {
        "type": "paragraph",
        "text": "Depending on the selected functionality, information transmitted to fal.ai may include:"
      },
      {
        "type": "list",
        "items": [
          "Text prompts and generation instructions.",
          "User-selected photographs and reference images.",
          "Images submitted for transformation or enhancement.",
          "Technical parameters necessary to complete the requested operation."
        ]
      },
      {
        "type": "paragraph",
        "text": "This information is processed to generate, transform, enhance or return the requested visual content."
      },
      {
        "type": "paragraph",
        "text": "fal.ai operates its own technical infrastructure and may process information in accordance with its applicable privacy policies, service terms and data processing arrangements."
      },
      {
        "type": "subheading",
        "text": "4.2. OpenAI"
      },
      {
        "type": "paragraph",
        "text": "The App uses OpenAI technology, including GPT-4o-mini or other compatible models, to provide AI-assisted prompt enhancement."
      },
      {
        "type": "paragraph",
        "text": "Text prompts and related instructions may be transmitted to OpenAI to refine, improve or process the user's request."
      },
      {
        "type": "paragraph",
        "text": "OpenAI processes information through its external infrastructure in accordance with applicable service terms, privacy policies and data processing arrangements."
      },
      {
        "type": "subheading",
        "text": "4.3. AI data transmission and permissions"
      },
      {
        "type": "paragraph",
        "text": "AI processing is not performed exclusively on your device."
      },
      {
        "type": "paragraph",
        "text": "When you request an AI-powered feature, relevant content must be transmitted to the applicable external service to perform the requested operation."
      },
      {
        "type": "paragraph",
        "text": "Where required by applicable law or platform requirements, we obtain the necessary permission before transmitting personal data to third-party AI services."
      },
      {
        "type": "paragraph",
        "text": "You may choose not to submit content for external AI processing by not using the relevant functionality."
      },
      {
        "type": "paragraph",
        "text": "We encourage you to review the applicable privacy information of external AI providers before submitting personal or sensitive content."
      },
      {
        "type": "heading",
        "text": "5. Camera and photo library permissions"
      },
      {
        "type": "paragraph",
        "text": "The App may request access to certain device functionality to provide its creative features."
      },
      {
        "type": "subheading",
        "text": "Camera"
      },
      {
        "type": "paragraph",
        "text": "Camera access allows you to capture photographs for use as reference images in AI-powered generation or image transformation."
      },
      {
        "type": "subheading",
        "text": "Photo Library"
      },
      {
        "type": "paragraph",
        "text": "Photo library access allows you to select existing photographs and images for AI processing."
      },
      {
        "type": "subheading",
        "text": "Photo Library — Add Only"
      },
      {
        "type": "paragraph",
        "text": "Add-only photo library access allows you to save generated images to your device's photo library."
      },
      {
        "type": "paragraph",
        "text": "Device permissions are managed through the iOS operating system."
      },
      {
        "type": "paragraph",
        "text": "You may grant, restrict or withdraw these permissions through your device settings. Restricting certain permissions may affect the availability of related functionality."
      },
      {
        "type": "paragraph",
        "text": "Photographs and images selected for AI processing may be transmitted to the applicable external AI provider as described in this Privacy Policy."
      },
      {
        "type": "heading",
        "text": "6. Local storage and generation history"
      },
      {
        "type": "paragraph",
        "text": "The App uses local device storage to maintain generation history, prompts, reference images and generated results associated with its functionality."
      },
      {
        "type": "paragraph",
        "text": "The Operator does not maintain a dedicated server-side storage system for user generation history, submitted prompts or generated images."
      },
      {
        "type": "paragraph",
        "text": "However, information transmitted to third-party AI services is processed on external infrastructure."
      },
      {
        "type": "paragraph",
        "text": "Third-party service providers may retain information for periods determined by their applicable service arrangements, security requirements, operational needs and legal obligations."
      },
      {
        "type": "paragraph",
        "text": "Local storage does not guarantee that information is never retained by an external service."
      },
      {
        "type": "paragraph",
        "text": "Removing the App generally removes locally stored application files. Content previously saved to your photo library, exported to another application or included in device backups may remain available separately."
      },
      {
        "type": "heading",
        "text": "7. Purchases and subscription management"
      },
      {
        "type": "paragraph",
        "text": "The App may offer paid subscriptions, promotional offers, free trials or other purchase options."
      },
      {
        "type": "paragraph",
        "text": "Transactions are processed through Apple In-App Purchase."
      },
      {
        "type": "paragraph",
        "text": "The App uses Apphud to support purchase validation, subscription status management and access to paid features."
      },
      {
        "type": "paragraph",
        "text": "Apphud may process purchase records, subscription information, application-related identifiers and technical information necessary to provide its services."
      },
      {
        "type": "paragraph",
        "text": "Apple and Apphud process information in accordance with their respective privacy policies and applicable service arrangements."
      },
      {
        "type": "paragraph",
        "text": "The Operator does not directly process or store your full payment-card details."
      },
      {
        "type": "paragraph",
        "text": "You may manage your subscriptions and purchase-related settings through your Apple Account."
      },
      {
        "type": "heading",
        "text": "8. Analytics, advertising and diagnostics"
      },
      {
        "type": "paragraph",
        "text": "The Operator does not currently use a dedicated Firebase analytics integration or a dedicated third-party crash reporting service within the App."
      },
      {
        "type": "paragraph",
        "text": "The App may rely on technical libraries, network communication tools and purchase management services that process operational information necessary for their functionality."
      },
      {
        "type": "paragraph",
        "text": "External service providers may independently process technical, transactional or diagnostic information in accordance with their respective service arrangements."
      },
      {
        "type": "paragraph",
        "text": "Any introduction of additional analytics, advertising, tracking or diagnostic functionality will be reflected in this Privacy Policy and relevant platform disclosures where required."
      },
      {
        "type": "heading",
        "text": "9. Legal bases for processing"
      },
      {
        "type": "paragraph",
        "text": "Where the General Data Protection Regulation (“GDPR”) or other applicable data protection laws require a legal basis for processing personal information, processing may rely on the following grounds, as appropriate:"
      },
      {
        "type": "list",
        "items": [
          "Performance of a contract: processing necessary to provide requested App functionality, AI generation, purchases and related services.",
          "Consent: processing based on your permission where consent is required, including certain device permissions or third-party disclosures.",
          "Legitimate interests: processing necessary for service security, misuse prevention, technical operation and responding to support requests, subject to applicable safeguards.",
          "Legal obligations: processing necessary to comply with applicable laws and regulatory requirements."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where processing relies on consent, you may withdraw that consent without affecting the lawfulness of processing carried out before withdrawal."
      },
      {
        "type": "heading",
        "text": "10. Information sharing and disclosure"
      },
      {
        "type": "paragraph",
        "text": "Information may be disclosed to external service providers where necessary to operate the App and provide requested functionality."
      },
      {
        "type": "paragraph",
        "text": "Relevant recipients may include:"
      },
      {
        "type": "list",
        "items": [
          "AI generation and image processing providers.",
          "AI-assisted prompt enhancement providers.",
          "Purchase and subscription management providers.",
          "Apple and its associated platform services.",
          "Competent authorities where disclosure is legally required."
        ]
      },
      {
        "type": "paragraph",
        "text": "Information may also be disclosed where reasonably necessary to protect legal rights, prevent misuse, investigate security issues or comply with applicable legal obligations."
      },
      {
        "type": "paragraph",
        "text": "When you voluntarily export or share generated content with another application, website or individual, the receiving party's own privacy practices may apply."
      },
      {
        "type": "heading",
        "text": "11. International data transfers"
      },
      {
        "type": "paragraph",
        "text": "Third-party service providers may operate infrastructure in countries other than your country of residence."
      },
      {
        "type": "paragraph",
        "text": "As a result, information submitted through the App may be processed internationally."
      },
      {
        "type": "paragraph",
        "text": "Where applicable data protection laws require safeguards for international transfers, appropriate transfer mechanisms must be used, which may include adequacy decisions, standard contractual clauses or other legally recognized safeguards."
      },
      {
        "type": "paragraph",
        "text": "You may contact us for further information about applicable international data transfer arrangements."
      },
      {
        "type": "heading",
        "text": "12. Data retention and deletion"
      },
      {
        "type": "paragraph",
        "text": "Locally stored content may remain on your device until it is removed through available application or device controls."
      },
      {
        "type": "paragraph",
        "text": "Uninstalling the App generally removes locally stored application files, subject to operating-system functionality, backups and separately exported content."
      },
      {
        "type": "paragraph",
        "text": "Information processed by external AI providers, Apple or Apphud may be retained according to their respective service arrangements, applicable legal requirements and operational needs."
      },
      {
        "type": "paragraph",
        "text": "Support communications may be retained for as long as reasonably necessary to respond to inquiries, resolve disputes or comply with applicable obligations."
      },
      {
        "type": "paragraph",
        "text": "Deleting locally stored information does not automatically delete information previously processed or retained by third-party providers."
      },
      {
        "type": "paragraph",
        "text": "You may contact us to request assistance with applicable data deletion rights."
      },
      {
        "type": "heading",
        "text": "13. Data security"
      },
      {
        "type": "paragraph",
        "text": "We take reasonable steps appropriate to the nature of the App and its functionality to protect information processed in connection with the service."
      },
      {
        "type": "paragraph",
        "text": "However, no method of electronic storage, network transmission or external processing can be guaranteed to be completely secure."
      },
      {
        "type": "paragraph",
        "text": "We encourage users to protect their devices, avoid submitting unnecessary sensitive information and review the content they choose to transmit to AI services."
      },
      {
        "type": "paragraph",
        "text": "External service providers are responsible for security measures within their respective infrastructure, subject to applicable legal and contractual obligations."
      },
      {
        "type": "heading",
        "text": "14. Your privacy rights"
      },
      {
        "type": "paragraph",
        "text": "Depending on your jurisdiction and applicable data protection laws, you may have the right to:"
      },
      {
        "type": "list",
        "items": [
          "Access personal information relating to you.",
          "Request correction of inaccurate information.",
          "Request deletion of personal information.",
          "Request restriction of certain processing activities.",
          "Object to processing where applicable.",
          "Request data portability.",
          "Withdraw consent where processing relies on consent.",
          "Lodge a complaint with a competent data protection authority."
        ]
      },
      {
        "type": "paragraph",
        "text": "These rights may be subject to applicable legal limitations and exceptions."
      },
      {
        "type": "paragraph",
        "text": "To exercise your rights, please contact us at the email address provided below."
      },
      {
        "type": "paragraph",
        "text": "Where a request concerns information held by a third-party service provider, we may direct you to the relevant provider or assist with the request where required by applicable law."
      },
      {
        "type": "heading",
        "text": "15. Children's privacy"
      },
      {
        "type": "paragraph",
        "text": "The App is not directed at children under the age of 13 or any higher applicable minimum age for the relevant processing or service."
      },
      {
        "type": "paragraph",
        "text": "We do not knowingly collect personal information from children in circumstances where such collection is prohibited by applicable law."
      },
      {
        "type": "paragraph",
        "text": "Where parental or legal guardian permission is required, the App must only be used with the necessary authorization."
      },
      {
        "type": "paragraph",
        "text": "If you believe that a child has provided personal information in violation of applicable requirements, please contact us so that appropriate action can be taken."
      },
      {
        "type": "heading",
        "text": "16. Third-party privacy policies"
      },
      {
        "type": "paragraph",
        "text": "The App relies on third-party technologies and services, including:"
      },
      {
        "type": "subheading",
        "text": "fal.ai"
      },
      {
        "type": "paragraph",
        "text": "AI image generation, transformation and enhancement services."
      },
      {
        "type": "subheading",
        "text": "OpenAI"
      },
      {
        "type": "paragraph",
        "text": "AI-assisted prompt enhancement and text processing."
      },
      {
        "type": "subheading",
        "text": "Apphud"
      },
      {
        "type": "paragraph",
        "text": "Purchase validation, subscription management and entitlement services."
      },
      {
        "type": "subheading",
        "text": "Apple"
      },
      {
        "type": "paragraph",
        "text": "Application distribution, payment processing, device permissions and operating-system functionality."
      },
      {
        "type": "paragraph",
        "text": "Each provider may process information under its own applicable privacy policies, service terms and data protection arrangements."
      },
      {
        "type": "paragraph",
        "text": "Their current privacy information is available through their respective official websites."
      },
      {
        "type": "heading",
        "text": "17. Changes to this Privacy Policy"
      },
      {
        "type": "paragraph",
        "text": "We may update this Privacy Policy to reflect changes in App functionality, third-party services, applicable legal requirements or information processing practices."
      },
      {
        "type": "paragraph",
        "text": "The updated version will include a revised effective date and will be made available through the App or its associated legal information page."
      },
      {
        "type": "paragraph",
        "text": "Where required by applicable law, we will provide additional notice or obtain renewed consent before implementing material changes to relevant processing activities."
      },
      {
        "type": "heading",
        "text": "18. Contact"
      },
      {
        "type": "paragraph",
        "text": "If you have questions about this Privacy Policy, personal information processing or your privacy rights, please contact:"
      },
      {
        "type": "paragraph",
        "text": "Operator: Laura Frank"
      },
      {
        "type": "paragraph",
        "text": "Application: Midjourney"
      },
      {
        "type": "paragraph",
        "text": "Privacy and support inquiries: laura@frankapp.click"
      }
    ]
  }
};
