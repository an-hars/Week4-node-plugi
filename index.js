
import chalk from 'chalk';
import cowsay from 'cowsay';
import figlet from 'figlet';
import gradient from 'gradient-string';


const nama = "Muhammad Anhar Solihin";
const nim = "F1D022013";


figlet(nama, (err, data) => {
    if (err) {
        console.log('Something went wrong...');
        return;
    }
  
    console.log(gradient.pastel.multiline(data));

    console.log(chalk.bold.blue("========================================"));
    console.log(chalk.white("Nama : ") + chalk.bold.cyan(nama));
    console.log(chalk.white("NIM  : ") + chalk.bold.yellow(nim));
    console.log(chalk.bold.blue("========================================"));
    console.log("\n"); 

 
    const quote = cowsay.say({
        text: "Coding itu seperti seni,\nterkadang abstrak tapi indah!",
        e: "$$",  
        T: "U "   
    });


    console.log(chalk.green(quote));
});