
		const prompt = require("prompt-sync")();

		let running = true;

		let mainMenu = `
		NOKIA MENU FUNCTION
 
		1. Phone book
		2. Messages
		3. Chat
		4. Call register
		5. Tones
		6. Settings
		7. Call divert
		8. Music
		9. Games
		10. Calculator
		11. Reminders
		12. Clock
		13. Profiles
		14. Services
		15. SIM services2
		0. Exit
		

		Pick a number :
		`;
		
		while(running == true){
		console.log(mainMenu);
		
		let userChoice = Number(prompt());


		switch(userChoice){
			case 1: console.log("Phone book");
			let phoneBookChoices = `
			1. Search
			2. Service Nos. 1
			3. Add name
			4. Erase
			5. Edit
			6. Copy
			7. Assign tone
			8. Send b’card
			9. Options
			10. Speed dials
			11. Voice tags
			99. Back to Main Menu

			Pick a number :
			`;

			console.log(phoneBookChoices);
			let phoneBookEntry = Number(prompt());

			switch(phoneBookEntry){	
				case 1: console.log("Search");
				break;
				case 2: console.log("Service Nos. 1");
				break;
				case 3: console.log("Add name");
				break;
				case 4: console.log("Erase");
				break;
				case 5: console.log("Edit");
				break;
				case 6: console.log("Copy");
				break;
				case 7: console.log("Assign tone");
				break;
				case 8: console.log("Send b’card");
				break;
				case 9: console.log("Options");
					let optionsMenu = `
					1. Memory in use
					2. Type of view
					3. Memory status

					Pick a number :
					`;

					console.log(optionsMenu);
					let optionsMenuChoice = Number(prompt());

					switch(optionsMenuChoice){
					case 1: console.log("Memory in use");
					break;
					case 2: console.log("Type of view");
					break;
					case 3: console.log("Memory status");
					break;
					default:console.log("Invalid Number");
					break;
					}
				
				
				break;
				case 10: console.log("Speed dials");
				break;
				case 11: console.log("Voice tags");
				break;
				case 99: break;
				default:console.log("Invalid Number");
				break;

			}
					
			
			

			
			break;
			case 2: console.log("Messages");
			let messagesMenu = `
			1. Write messages
			2. Inbox
			3. Outbox
			4. Picture messages
			5. Templates
			6. Smileys
			7. Message settings
			8. Info service
			9. Voice mailbox number 4
			10. Service command editor
			99. Back to Main Menu

			Pick a number :
			`;
			
			console.log(messagesMenu);
			let messageEntry = Number(prompt());

			switch(messageEntry){
				case 1: console.log("Write messages");
				break;
				case 2: console.log("Inbox");
				break;
				case 3: console.log("Outbox");
				break;
				case 4: console.log("Picture messages");
				break;
				case 5: console.log("Templates");
				break;
				case 6: console.log("Smileys");
				break;
				case 7: console.log("Message settings");
				let MessageSettingsMenu = `
				1. Set 12
				2. Common 3

				Pick a number :
				`;

				console.log(MessageSettingsMenu);
				let messageSettingsEntry = Number(prompt());

				switch(messageSettingsEntry){
					case 1: console.log("Set 12");
					let set12Menu = `
					1. Message centre number
					2. Messages sent as
					3. Message validity
					99. Back to Main Menu

					Pick a number :
					`;

					console.log(set12Menu);
					let set12Entry = Number(prompt());

					switch(set12Entry){
						case 1: console.log("Message centre number");
						break;
						case 2: console.log("Messages sent as");
						break;
						case 3: console.log("Message validity");
						break;
						case 99: break;
						default: console.log("Invalid Message");
						break;
					}
					break;
					case 2: console.log("Common 3");
					let common3Menu = `
					1. Delivery reports
					2. Reply via same centre
					3. Character support
					99. Back to Main Menu

					Pick a number :
					`;

					console.log(common3Menu);
					let common3Entry = Number(prompt());
				
					switch(common3Entry){
						case 1: console.log("Delivery reports");
						break;
						case 2: console.log("Reply via same centre");
						break;
						case 3: console.log("Character support");
						break;
						case 99: break;
						default: console.log("Invalid Message");
						break;
					}
					break;
					
			default: console.log("Invalid Message");
			break;
			

					
					
					
			}

				break;
				case 8: console.log("Info service");
				break;
				case 9: console.log("Voice mailbox number 4");
				break;
				case 10: console.log("Service command editor");
				break;
				case 99: break;
				default:console.log("Invalid Number");
				break;
				
			}
			
			break;
			case 3: console.log("Chat");
			break;
			case 4: console.log("Call register");
			let callRegisterMenu = `
			1. Missed calls
			2. Received calls
			3. Dialled numbers
			4. Erase recent call lists
			5. Show call duration
			6. Show call costs
			7. Call cost settings
			8. Prepaid credit
			99. Back to Main Menu

			Pick a number :
			`;
			
			console.log(callRegisterMenu);
			let callRegisterEntry = Number(prompt());

			switch(callRegisterEntry){
				case 1: console.log("Missed calls");
				break;
				case 2: console.log("Received calls");
				break;
				case 3: console.log("Dialled numbers");
				break;
				case 4: console.log("Erase recent call lists");
				break;
				case 5: console.log("Show call duration");
				let showCallMenu = `
				1. Last call duration
				2. All calls’ duration
				3. Received calls’ duration
				4. Dialled calls’ duration
				5. Clear timers
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(showCallMenu);
				let showCallEntry = Number(prompt());

				switch(showCallEntry){
					case 1: console.log("Last call duration");
					break;
					case 2: console.log("All calls’ duration");
					break;
					case 3: console.log("Received calls’ duration");
					break;
					case 4: console.log("Dialled calls’ duration");
					break;
					case 5: console.log("Clear timers");
					break;
					case 99: break;
					default:console.log("Invalid Number");
					break;
				}
				break;
				case 6: console.log("Show call costs");
				let callCostMenu = `
				1. Last call cost
				2. All calls’ cost
				3. Clear counters
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(callCostMenu);
				let callCostEntry = Number(prompt());

				switch(callCostEntry){
					case 1: console.log("Last call cost");
					break;
					case 2: console.log("All calls’ cost");
					break;
					case 3: console.log("Clear counters");
					break;
					case 99: break;
					default: console.log("Invalid Number");
					break;
				}
				break;
				case 7: console.log("Call cost settings");
				let callCostSettingMenu = `
				1. Call cost limit
				2. Show costs in
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(callCostSettingMenu);
				let callCostSettingsEntry = Number(prompt());

				switch(callCostSettingsEntry){
					case 1: console.log("Call cost limit");
					break;
					case 2: console.log("Show costs in");
					break;
					case 99: break;
					default: console.log("Invalid Number");
					break;
				}
				
				break;
				case 8: console.log("Prepaid credit");
				break;
				case 99: break;
				default:console.log("Invalid Number");
				break;

			}
			break;
			case 5: console.log("Tones");
			let tonesMenu = `
			1. Ringing tone
			2. Ringing volume
			3. Incoming call alert
			4. Message alert tone
			5. Keypad tones
			6. Warning tones
			7. Vibrating alert
			8. Screen saver
			99. Back to Main Menu

			Pick a number :
			`;

			console.log(tonesMenu);
			let tonesEntry = Number(prompt());

			switch(tonesEntry){
				case 1: console.log("Ringing tone");
				break;
				case 2: console.log("Ringing volume");
				break;
				case 3: console.log("Incoming call alert");
				break;
				case 4: console.log("Message alert tone");
				break;
				case 5: console.log("Keypad tones");
				break;
				case 6: console.log("Warning tones");
				break;
				case 7: console.log("Vibrating alert");
				break;
				case 8: console.log("Screen saver");
				break;
				case 99: break;
				default: console.log("Invalid Number");
				break;
			}
			break;
			case 6: console.log("Settings");
			let settingsMenu = `
			1. Call settings
			2. Phone settings
			3. Security settings
			4. Restore factory settings
			99. Back to Main Menu

			Pick a number :
			`;

			console.log(settingsMenu);
			let settingsEntry = Number(prompt());

			switch(settingsEntry){
				case 1: console.log("Call settings");
				let callSettingsMenu = `
				1. Automatic redial
				2. Speed dialling
				3. Call waiting options
				4. Own number sending
				5. Phone line in use
				6. Automatic answer
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(callSettingsMenu);
				let callSettingsEntry = Number(prompt());

				switch(callSettingsEntry){
					case 1: console.log("Automatic redial");
					break;
					case 2: console.log("Speed dialling");
					break;
					case 3: console.log("Call waiting options");
					break;
					case 4: console.log("Own number sending");
					break;
					case 5: console.log("Phone line in use");
					break;
					case 6: console.log("Automatic answer");
					break;
					case 99: break;
					default: console.log("Invalid Number");
					break;
				}
				break;
				case 2: console.log("Phone settings");
				let phoneSettingsMenu = `
				1. Language
				2. Cell info display
				3. Welcome note
				4. Network selection
				5. Confirm SIM service actions
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(phoneSettingsMenu);
				let phoneSettingsEntry = Number(prompt());

				switch(phoneSettingsEntry){
					case 1: console.log("Language");
					break;
					case 2: console.log("Cell info display");
					break;
					case 3: console.log("Welcome note");
					break;
					case 4: console.log("Network selection");
					break;
					case 5: console.log("Confirm SIM service actions");
					break;
					case 99: break;
					default: console.log("Invalid Number");
					break;
				}
				
				break;
				case 3: console.log("Security settings");
				let securitySettingsMenu = `
				1. PIN code request
				2. Call barring service
				3. Fixed dialling
				4. Closed user group
				5. Security level
				6. Change access codes
				99. Back to Main Menu

				Pick a number :
				`;

				console.log(securitySettingsMenu);
				let securitySettingEntry = Number(prompt());

				switch(securitySettingEntry){
					case 1: console.log("PIN code request");
					break;
					case 2: console.log("Call barring service");
					break;
					case 3: console.log("Fixed dialling");
					break;
					case 4: console.log("Closed user group");
					break;
					case 5: console.log("Security level");
					break;
					case 6: console.log("Change access codes");
					break;
					case 99: break;
					default: console.log("Invalid Number");
					break;
				}

				break;
				case 4: console.log("Restore factory settings");
				break;
				case 99: break;
				default: console.log("Invalid Number");
				break;
			}	
			
			break;
			case 7: console.log("Call divert");
			break;
			case 8: console.log("Music");
			let musicMenu = `
			1. Music player
			2. Radio
			3. Recorder
			4. Track list
			99. Back to Main Menu

			Pick a number :
			`;

			console.log(musicMenu);
			let musicEntry = Number(prompt());

			switch(musicEntry){
				case 1: console.log("Music player");
				break;
				case 2: console.log("Radio");
				break;
				case 3: console.log("Recorder");
				break;
				case 4: console.log("Track list");
				break;
				case 99: break;
				default: console.log("Invalid Number");
				break;
			}
			break;
			case 9: console.log("Games");
			break;
			case 10: console.log("Calculator");
			break;
			case 11: console.log("Reminders");
			break;
			case 12: console.log("Clock");
			let clockMenu = `
			1. Alarm clock
			2. Clock settings
			3. Date setting
			4. Stopwatch
			5. Countdown timer
			6. Auto update of date and time
			99. Back to Main Menu

			Pick a number :
			`;

			console.log(clockMenu);
			let clockEntry = Number(prompt());

			switch(clockEntry){
				case 1: console.log("Alarm clock");
				break;
				case 2: console.log("Clock settings");
				break;
				case 3: console.log("Date setting");
				break;
				case 4: console.log("Stopwatch");
				break;
				case 5: console.log("Countdown timer");
				break;
				case 6: console.log("Auto update of date and time");
				break;
				case 99: break;
				default: console.log("Invalid Number");
				break;
			}
			break;
			case 13: console.log("Profiles");
			break;
			case 14: console.log("Services");
			break;
			case 15: console.log("SIM services2");
			break;
			case 0: console.log("You have successfuly Exited this Program");
			running = false;
			break;
			default:console.log("Invalid Number");
			break;

		}


		}

	


