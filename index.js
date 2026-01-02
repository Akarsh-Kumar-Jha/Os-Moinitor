import os from "node:os";
import chalk from 'chalk';

function CalcUsage() {
  const oldCpus = os.cpus();

  setTimeout(() => {
    const newCpus = os.cpus();
    const UsageResult = newCpus.map((cpu, index) => {
      return {
        id:index,
        model:cpu.model,
        usage:findUsage(oldCpus[index], cpu).toFixed(2) + "%"
      };
    });
    console.clear();
    console.log(chalk.blue('========= Monitoring... ========='));
 console.log(`Cpus Present : ${chalk.greenBright(os.cpus().length)}`);
    console.table(UsageResult);
    console.log(`${chalk.redBright(`Memory Usage: ${os.freemem()/1024/1024/1024}/${os.totalmem()/1024/1024/1024 }`) } GB`);
  },2000);
}

function findUsage(oldCpu,newCpu){
const oldCpuTotalTime = Object.values(oldCpu.times).reduce((a,b) => a + b);
const newCpuTotalTime = Object.values(newCpu.times).reduce((a,b) => a + b);
const idle = newCpu.times.idle - oldCpu.times.idle;
const newCpuTotal = newCpuTotalTime - oldCpuTotalTime;
const used = newCpuTotal - idle;
return (used*100)/newCpuTotal;
}

setInterval(() => {
  CalcUsage();
},1000);
