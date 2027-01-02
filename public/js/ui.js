(()=>{'use strict';
const $=id=>document.getElementById(id), app=$('app'), modal=$('modal'), body=$('modalBody'), close=$('closeModal');
let s=Save.read(), tab='home', running=false, timer=null, modalKind='', toastTimer, team=[], debugId=CHARACTERS[0].id, debugTopic='daily', titleScreen=true, suspended=false, cooldownUntil=0, hold=null, animating=false, logTop=0, logFollow=true, logLife=null, draftName='', lastLogCount=-1, sandboxBackup=null, sandboxMode=false, debugSection='home', devProfileId=CHARACTERS[0].id, devProfileTab='overview', devReturnProfile=false;
const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function choice200(text,action){
 const v=String(text??'');
 const m=v.match(/^(.+?)（([^（）]*(?:霊力|健康|結束|安定度|資源|体力|信頼|好感|適性)[^（）]*(?:[＋−↑↓]|回復|不足)[^（）]*)）$/u)||(action==='answer190'&&v.match(/^(.+?」)(.+)$/u));
 return m?h(m[1])+'<small class="effect200">'+h(m[2])+'</small>':h(v)
}
const btn=(text,action,arg='',cls='',disabled=false)=>`<button class="${cls}" data-act="${action}" data-arg="${h(arg)}" ${disabled?'disabled':''}>${choice200(text,action)}</button>`;
const THEME_KEY='yaiba-manimani-theme';
let theme='light';
function applyTheme(value){theme='light';document.documentElement.dataset.theme=theme;document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#252333':'#f7f4f8';try{localStorage.setItem(THEME_KEY,theme)}catch{}}
applyTheme(theme);
const tabIcons={home:'<path d="M3 11l9-8 9 8v9h-6v-6H9v6H3z"/>',swords:'<path d="M4 4h7a2 2 0 012 2v15a3 3 0 00-3-2H4zm16 0h-5a2 2 0 00-2 2v15a3 3 0 013-2h4z"/>',forge:'<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',status:'<path d="M5 20v-6m7 6V8m7 12V4"/>'};
function navButton(t,n){return `<button type="button" data-act="tab" data-arg="${t}" class="${tab===t?'selected':''}" ${tab===t?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${tabIcons[t]}</svg><span>${n}</span></button>`}
const bladeArt='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAA4X0lEQVR42u29eXyV53kmfD3P+55NR0f7joQEEtoASYjNBsxiYxZjNgM22ImT1LWnaZJfpm1m2ub7pm4606SdNs3k60wySZtM6yRNbGfxxm5wwQiDhTYkBAhJSEIb2qWzv8tzzx/nvMeSnbT5Ei8H81y/n35Yss7ROdJzPfd93SsgISHxgYDJX4GEPPySCBJ3KbIlCSTuxpvfBuBvAPgA/BMAJwAuSSBxt7g9xQC8ACj68dXo1xX5K5L4OINH/y0HMAJAANCi/+6QJJC4mwgwFr39jei/rQASpSskEa+H9oN8fhPAEgB/ELUGXP7aJe4WCyCiHyaAIICKqAWQJJC4KywAADDOOTHGnAD+IkoMCYmPtQUYn2UBrGiQGdUEqz9E8klIfGiwxG0ygCuMMQJgJiUl0aFDhygjI8MAQIyx12cRQApiiY+NC2S5NkEAAcYiZ7u8vBw7duzAJz7xCUVRFAHggVmCWBJA4mOnARgAG1GED6OjoxgYGEBlZSXWrFnDiIgYY/8VwKIoaaQrJPGxIQCL+vo9UQLQ6OgoNE2DruvYunUrS0xMFADcjLEvRQkgrYDEx4YAPCp0f2F9IRgMIhgMwjAMZGRk4P777+dEJBhjTwCojhJGWgGJj40L9I45YIyZpon+/n7Y7XYEAgFs2LCBzZs3j4jIzRj7qvwTSHycCGAJ4U4AQcYYB0DXr18HABiGAY/Hg40bNypRK7AdwL1RQSzrhCQ+NgS4AuCWJYRbW1sxNjYGp9MJn8+H2tpaFBYWkhCCMca+8q7HSkjc0QRgAGYA9BERGGMiEAjg+PHjcDgcEELA4XDgySefVOx2uwDwgKqqKyEjQhIfAZQP6DkFgHQA26yD3dfXB13XUVNTg0AggPT0dExNTYne3l6FMZZERD+NkkdaAok7mgA8eohzGGOPAWApKSnQNI11dnbC6/WiuroaRIR58+bx+vp6EQqFSm0221EhxOCsx0tI3JEEsG7xJMbYk4wx9Xvf+x527tzJXn31Vdy8eRO3bt1CcXExsrOzYbPZRFtbmw3AIiL6odQDEnc6ASz4OOePEFFGbW0tfeELX2BZ2dk4eeIEhoaGYLfbUV5ejvz8fD4wMCCGh4cX2my260KIy9HXJUkgcceJYOv2VgBMq6r6AgB29uxZGhgawoEDB7BixQowxmAYBgDANE3s27cPCQkJpOv6syUlJQ7IDLHEHUyAmAtDRD8D4L948SIfHBhAQkICtmzZAiKCqqrgnCMcDiMzM5MfOHBAcM5Lu7q6/gKyc0ziDieAAMB0XW8DUBfw+9nIyIhps9mg6zoAIBAIwDRNKIoCv9+PdevW8eXLlwsi+rzL5VqJSImETI5J3JEEiOkLh8PxM90wcOLECaZwjvSMDABAV3c3AoEAFEUBYwzhcJht2rQJiqIkhMPhv5t1+KUrJHFHEkAAgNPpfB3A2BunT/Oh4WHatnUrUlJSMDgwgOnp6dkEQElJCd+1a5chhFjHGPtvUSsgCSDxwd7SH6QOCIfDM5zzQ6OjozlLlyyh9Rs2sK7OTjQ3NyMjIwOlpaXQNA2ccxiGgQULFrCOjg6anJxcqarq60KIfsjcgMQdaAGs5xeqql4RQuDEiRMEAPsPHADnHGfPnkUgEADnHEQE0zRhs9nYY489RqqqOoUQX4+SlElLIHGnWYAYARhj40KIJ8bGx/nWrVtRVVXFLl++jObmZqSlpaGiogKhUAiMMWiahqysLB4Oh83Ozs5CVVVnhBB1kLkBiTuQAASACyF6VFVdNDM9XZOUnGxu2rSJL1u2DK+88gouXLiA5ORkLFy4EEIIEBGEECgpKWFXr16lycnJ1W63+4iu68PSFZK40wgAy3VxOBxDpml+amx0VN29ezfLzs5GZWUlDh8+jPr6eoyOjmLp0qVQVRW6rsPpdLL58+eLxsbGhGAwuHD58uXPDw0NycMvcUdpACAaDQoEAheJqK6np4eNjY6awWAQGzdswE9/9jMsWLAAb7/9Nr73ve9BCAFVVREMBlFcXKxs27bNJKKtly9ffgwyQSZxBxIAABTGGNnt9tc1TcOrr75KycnJGBsfx6pVq/DjH/8YhYWFaG1txZEjR+BwOMAYi7VQ5uTkkK7rz+bk5GRClklI3GEukOUGkcPhSNJ1/ZDd4WC7d+9mRASfz4cFCxciyePB0aNHMTExgdWrV0NVVRiGAZfLxRITE0VLS0tGIBBgRHRCCmKJO80CmABYIBA4yhi79Mbp0/zixYvC7XaDc46Z6Wms37gRDocDwWAQuq6DMQbOOQKBAFauXMnXrFkjTNN8xuFwbIQsk5C4wwhg/SyRlJT0ZSGEOHrkCOx2O4BIs3xaairWr1+PYDCIW7duwWazIdpSiVAoxPbv34/CwsKkcDj8/ezs7CzIyXISdxgBTABsamrqNIDGI0eO8NHRUWG322GaJjweD4oXLQIA+P1+KErkgmeMwTRN2O12vnfvXtPhcCwYGRn522effVYmxyTuKAIAAGeMCVVV/7mnpwenXn+dEhMTYZomiAhBvz9WF2RNlAAQc4UWL17MN2zYIIjoE1/72td2Q45TkbjDCEAAkJ6e/hpjLPzcc88p4XCYOOcQQqC8vBxEhJaWFmiaBmvALgCrbJrdf//9SEtLY5qmfSUzMzMRMiok8VtA+QgIwP1+/ySAov7+/toHHnhAFBUVcb/fj8rFi3H82DFcv34dZWVlyMnJmUMEIQSSkpKYy+UyW1pacsLhsEpEJwGoUWsgIRHXBED0tqbc3Nxmr9f7e+np6bYtW7ZgenqapaamonD+fLz44ouYmJjAihUrIqyJimHGGHRdR2FhIZuYmKBbt26tsNvt7aZptksSSNwpBCAASiAQmCKi4r6+vmWPHTwonE4nDwQCqKiowK1bt3DmzBkoioKlS5fCNE0IIWZbArZkyRLcuHHDNjY29qDT6TxvGEYPZH5A4g4gAAAwIoLb7e6emJj43bT0dGXjxo3w+/2MMYa169bhzJkzePPNNzE2NoYFCxbA5XLBNE0wxiCEgM1mY6WlpaKhoSEhEAisSU5O/pdwOByQekDiTiAAAeCGYdxmjJU0NjTUbN68WeTm5vJgMIjExERsefBBXGlvR11dHTo6OlBTUxPLDXDOoes60tLSWFZWltnU1JSladr8+fPnH56enpZukETcE8DSAnC73R0+n+/pjo4O5eDBg8wwTei6jpTUVOzatQtvnjuHa9euwePxoKysbE6WWNM0FBYWckVRjPb29mqfz8eI6JR0hSTuBAIQIpMjRjnnmwYHBhZs2rTJLCws5LquIxwOIzk5GQUFBXjh+ecRDodxzz33zNECAKDrOoqLi9mtW7fE7du3V7pcrlOGYdySJJD4dcDj4OeT3W7/fw3DEF/58z9nhmkCAFRVRSAQQE1NDUrLynD79m2Mj49DVdVYkswiAhGxp59+ms2fPz8hGAx+pbCw0AmZH5C4AwhgAuChUOg85/zkhQsX+Iljx8yk5GQIIaBpGjIyMrBy5UoEAgHcunULdrt9TpbYmjJns9n4gQMHTKfTubWvr+/bzz77rPX+JAkk4pYAMbjd7mcBGC+9/DKbfcKt+D9jbM7tP+dNREslysvLlfvuu88kok9/9atffRJy/5jEHUAAAUDxer0XGWPfOXL4MD9//rxITEwEEcEwDNQuWwYiwsjISGyCxHvEjKLA5/Nh69atPC8vT+i6/k1VVe+VJJC4EywAAWDFxcVf0TSt///75jcZ51wwAJqm4d41a+B2u3H27FlMTk7GNs28h0lCwOVysQMHDsButyeZpvk9AB6pByTiMQr0bgIoExMTPpvN5r958+aulatWUWlZGfN6vcjPz4fdbsfhw4cxMDCA2traWMcY53yOHtB1Hbm5uWxgYMAcHBzMUhRlPhH9HDIqJBHHBIhZpFWrVl3p6+vb3tPTk7d//34BIhYOh7Fx40aYQuDll19Gf38/Kisr4fF4EA6H55DAIkJWVhavr683DcOoVhSllYhkvZBE/BOgv79fczgc3X29vZ8sLinBqlWrmN/vRzgcxrZt2xAKhfDKK6+gvb0d6enpyM/PhxkNnc62AllZWQgGg6yrq0swxnYQ0XkANyFnC0nEMQEIAMvPzx+cmZnZ2dTUlPPwzp2UnJzMTNNEKBTCgw8+CJ/Ph9OnT6O+vh6hUAiLFi0CY2xO1ahpmigsLGRXrlyhmZkZJ2NsDYCfI7LBUuoBibgkAAAo09PTuqqqadPT0w9omiZ27tzJrRmimqZh+/btmJiYQGNjI27evInFixcjKysrViZhFcy53W5kZ2fzpqYmk4gyASwB8Ly0ABLxTAAGAC6X67ppmo9eu3YtZe3atVRYWMis5RoAUFNTg1defhlerxdr1qxBWloaDMOIZYetOaMFBQUIhUL8xo0bBue8lIjGAFyQolgCiM/4uECka2yEc/6tQCDA/vMf/zFZI9Q55wgGg8jNzUVNTQ2ICAMDA7/8zXEOv9+PLVu2IC8vj4vIavo/A5A9m2wS0gLEJTmFEG2KouwdHhrKNHRdbH/oIRYIBMAYg9PphNfrxbFjx+DxeLB8+fL3RIQsXeBwOFBQUMAaGhrINE0357yZiFoA2GRUSBIgnq1TkHM+zBh7tLm52aitrVVKS0sRCoVgs9nAFQU/+uEP4ff7UVVVBZfL9Z5q0Vm5AXg8Hrp8+TIxxioVRWkTQnRLV0gSIF5BADgRXWeMrTYMo7SpsZEOPPoos9lsCGsa8nJzcePGDTQ2NkLTNKxcuTI2UuXdJIiuYGKGYeDGjRuZjLGDRHQaQJ8kgSRAPIOI6JjNZrONjo7WZmdnq+vXr4fP64XdbsfyFStw8sQJtLS0wOl0YsmSJRBCxGYNWQSwRHFlZSWbmpoy+vr67Jzze4noewB0qQckAeLZFfI7nc7LhmH8/pUrVxw7duygtLQ0FggEkJGRgS1bt+LNN9/EmTNn0Nvbi8LCQng8HiQkJLynoZ6IUFVVxXt7e42RkZFsznlldJ+xTJBJAsQvCXRdT+ScP+b1elOnp6Zo586dTNf1WM/Awzt3IjMjA6+//jqOHj2Kvr4+jIyMICsra442sHqKS0tLeXt7u+H1eherqhoSQpyFLJWQBIhjKzDDGJthjO1pbW0Vy5cv5+UVFQiHw5Ex6k4nNt1/P/bu3YvhoSGcPXsWHR0dCAQCqK2tjeUIrCyxx+NBZWUla2trEz6f735FUdqI6IrUA5IA8SyIrzBFWUVCLBocHBT79+9npmmCcw5BBK/Xi6SkJOx95BE0NTej5+ZNhEIhLFu2DE6nM2YFrMhQUlISW7p0Kbt69Sr3er27bTbbS0KI29IduntwpzWKaMIw/gvnPHj+/Hk8/8ILlJ6eHrvdbTYbgsEgFEXBvn37IISA1+tFOByeExUCIkmycDiMzMxM9swzz5hut9tpGMY/yXmjkgDxCmsSdD0RfZsxxr/6l38p2traYmIXiDTTh8NhFBcXwx39ujVq/T1vPtpKmZ+frxw6dMgkohUTExPfsSyOJIEkQDySgBHR1xhjzSMjI8of/eEfinf3C+u6joKCAqRE64NCodCv9gGjrZTLli1TVq9ebZim+biqql+E3EIjNUAck9ZPRG2Kojze19eneL1ebNu2jYVCIXDOYZomkpKTcfHiRXR0dMDlcmHFihXw+/0A8B53yEJUFNP09PR6VVVPCiH6pR6QBIhHQawA6CWiTM75vZcuXRIrV63iFRUVsGqFbDYbFixYgBdfeAF9fX1ITk7GggULYmNUZmeLZ88brayspObmZkcgEFgbnTcalsdEEiAewQA0McYOAEjt6u4We/fuZZYrpGka5s+fj7y8PJw5cwZvvfUW+vv7UVRUhJSUFNhsNhiG8c6TRYmRkpLC8vPzjebm5uxQKKQBeAMyPyAJEKeukI+IhjnnewcHBjA8NMR27tzJNE2DoijQNA3LV6zA9u3bYQqBkydPoq6uDr29vejr60NpaelcRkVrhgoKCphhGOL69eurbDZbrxCiBTI/IAkQp65QKxHN45yvbG1tFfkFBXz16tWxRXuhUAiZmZl4+OGHsf2hh1B37hza2trQ3d2NsrKyOZ1kVmRI0zRWXl7O+vv77UNDQ9vcbveruq4PSz0go0DxGBXiAL4MoIExpnz9b/9WDA4Owu5wgIhiJBgfH0dVVRW+/3/+DzweDxhj7xmzGGMWEYiI7d6923S73Ql+v/+7qampyVG3S4ZGJQHiygoAwLgQ4ouMMX9fXx8dOXKEUlNSYrkBzjlsNhvGx8dRXFyMNWvWgIjm9BDP+aVEk2R5eXnKE088YXLO75menpahUekCxXdUiDHmZYztaGttFevXr+e5ublzusSiS/bQceMGzp8/j7y8PJSVlcEKn75bD2iahqKiIhYKhURXV9d9NpvtphCiWbpC0gLEpSskhPhHIjo8ODioPPHEE2J0dDRWAxT7RiFQkJ8PIkJjYyOCweC/OXTX7/ezPXv28MrKSpuu63+fmJhYjncyxRLSAsQVdACnFEV5bHJyMmVwcFDs2r2bza4ENQwDefPm4ZWXX0ZfXx+EEFi8eHFsEO+7LUHUGrDS0lLzypUrCVNTU7mMsRekFZAEiNf34yWiIUVR9ly9ehWr77mHlZWVsVAwCM45DMNARkYG8vPzcfLkSVy7dg1TU1NYtGgRkpKSoOv6e5JkpmkiNTWVpaamivr6+grO+SQRXYDMD0gCxKkeaOWcF4BoRVd3tziwfz+3ojvWWJUlS5Zg7dq1qL90Cc1NTbh27RpcLhfS0tLgcDhiGyktEoTDYZafn8+8Xi/r6el5kHPeQ0TNkgSSAHGpbYjoTUVR7h8YGMjXNE3s2LGDWdPlOOcIhUJYWFyMXbt2wdB1nD59Go2Njbh27RoqKyt/6YQJImKLFi3C5cuXFa/X+4CqqmeEELKpXhIg7sAABBVFaQHweEtLi1pTXc3KKypYMOoKWSRISEjAnj174HQ6cebMGUxPT6O8vBw5OTnvmTRnmiZcLhcrKioym5qaXJqmbXC5XD8zDGNGkkBGgeItKqQahvE25/yPQ6GQ8qUvfckcGRmB3W6PRYWsconx8XF85jOfQU5ODmw2G3Jycua4QLOjQsFgEIsWLVI2btxoElFJOBz+OYBCyByBJECcwQSgGIbxPVVVj/X09Kjf+Lu/M1NmJcgsEpimCbvdjlWrVsEwDGia9itLpq3+gS1btigLFy4UQojVnPNTAGqjP1OVx0oSIF4EsQAQ8ng8Bznnjc8995zy0i9+YWZlZ2P2oF1rkvTC4mIQEerr62P5g1+WH4iWTmPfvn3c4XCYRFTMGHsZQCkAQ5JAaoC4eo+hUCioKEqjpmmPHT12zFVZUSGqqqqY3++fE/dPTkrCD37wA/T09CAlJQWLFi2CYRgxl+ndk6dzc3Ph8/l4d3e3wTlPIaIHAJwAMCajQ5IA8WQJFCHEQJQEuw6/9ppr2bJloiIqii0tUFhYCE9iIk6dOoWWlhYAsGaKgojmRIUsUbxgwQK0tbVxr9drMsayATwE4CyAISmMJQHiiQQqEd1wu90XgsHg3jNnzjj37N2LpKQkput6jATr169HVlYWLtXXo6WlBRcvXsTY2BgKCwvfM1rFcp0yMzPx9ttvc865SUQZAHYDaAQgh+9KAsRXZEjX9e6EhITLU1NTj169epX27dvHKNJoD8YYgsEg7r33XuzatQuapuHSpUvo7e1FMBhEdXX1L13CkZeXB8Mw0NnZyRljJoAkANsB/ALAuCSBJEA8kcCm6/p1p9MZ7Ozs3DY1PW3OXsHEGIPf70dKSgoefewxtLW1oeP6dQghcO+99/7SydO6rmPJkiWYnp5GX1+fZQk8AFYDeBGA7CuWBIgvd6i6uvri6OhoVcOlS5V5eXnm2rVruc/niyXJrF745KQkvPjii3A4HFi1alWscvTdYVLTNFFVVYWuri6MjY1ZJCgAUAbgJ5A5AkmAeCLB0NCQWLZs2c9uDw9vOnv2bNH69evNwsJCHoz2BiiKAsMwkJ+fj9OnT6O7uxsLFy5EcXExAoHAe6JCQghwzrFo0SK0tLQgGAxa7lBlNCp0UbpCkgDxBD40NGRm5+S8Njk5+eTFixc9+/fvF06nM1Y+bZomkpOToes6Tp44gZs3byI5ORnz58+PTZV492rWlJQUFBQUoLGxEUTEom7XwwAuA2iXJJAEiCdXSPH5fL7ExMS3h4aGDra1tSn7HnmEERGzKkfD4TBqamowPjaGCxcuoKGhAf39/XA4HMjKyord/hYJoq2UsNlsuHLlCuOcW8m0jQBejVoDSQJJgPjRA5qm3XS5XDM3btzYMTMzI3Y8/HBMFEcb5LHj4YexYeNGDA8N4cKFC6ivr0dvby8qKyvhcDhiJLB2GZeXl2Nqagq9vb2Mc05RUbwGwL9ERbFsqJEEiB8S7N27t76jo6P20qVL5fn5+ea9a9Zwr9cLRVFig7aKCgvxxBNPgDGGc+fOYXR0FIsXL0ZOTs6c0SoAYBgGFi9ejJs3b2JsbIxFRfE8AOUAXkKkbkhOmJAEiA+0t7cLh8NxRgjxybNnz3rWrVsnFixYEJs3yhhDKBQCEaG0rAwvv/QSfD4fqqqqkJubO4cAszfRLF26FNevX8f09DTnnBtEtBjA8mhkSBJAEiB+9IBhGDMOh+NCIBA42NTUpO7ctQsul4tZpdGWe5OVlYXOzk40NzfD6XSipqbmPRWks/oHUFZWhqamJoTDYc4YMxAJjeoAzkg9IAkQbyTodblcHYODg482NDSYBw8eZJxzNrs/QFVVqKqKF198ESMjI5g3bx4KCgoQCoXmzBmykmQZGRlISEhAS0sLeEQQmAAeAJCASPGcnDAhCRA/esAwjDabzZbY29u77kZnp7F7925l9pCt6M5hTE9P4+2338aVK1eQl5uLwsJCENGcFa3W9xcVFWFkZAQDAwMWCQSAdQBGAbwtLYEkQFyRQAhx2mazVV5tb1+i67qxfft2Prt8WgiBzZs3g4TA2bNn0dDQAKfTiZSUFCQkJMDlcsUiSECkIb+iogK9vb0YGxuzIkwCkerR8wC6ZGRIEiCeYCYnJx83DGPlhQsXSgrnzzdX33MP9/l8UFU1tox7y9atyM/PR0NDA96+eBGn33gDA/39aGtrQ0ZGBlJSUmKNNQ6HA5WVlWhoaEAoFGJRV4lHLcG35OGXBIgnK8BDoVAoMTHxNU3TVp88eXJhTU2NKCsrY7NHKQaDQaxYsQI7d+5E3rx5uNXXh2vXrmFgYACMMdTW1sbGM0Y3U87WAyxqBdIA+ADUQTbSSALEkygOh8OBpKSkc4FA4LGGhobE/QcOwGazxcqnrekSycnJ2LBhA7Zs2YLXXnsNPp8PBQUFqKqqikWIrCjSwoULYZombty4MdsV2gJgGEC9JMGHBxl9+HfcIADKzMxMV0JCwqe6urrEt7/9bZGalkazt8soigJd13H79m3My8/H4iVLYn3Ds0ohYqI4GAxi165dqK6uhhCC8Yg5IQD/G8BjkH3F0gLEmztkGEanoijJTY2Na8vLy0VVdTUPRsslgHcqQ11OJ7q7unDu3Dnouo6amhrYbLb3PikRKisr0dzcDL/fzxhjFks2IJIpHpOiWFqAuCEBESk1NTV/EgwG/+ULn/uccqW11XS8a/I0AAgiLKutBeccw8PDuHnzJpxO55xRLNaQXrfbjaeeegpJSUkgIh4lQRYinWS5kAu7pQWII7ChoSGzurr6dE9Pzy6/35996NAhc2ZmhluLuDnnCIdCKC0vR3t7O65HxfDy5cvhcrmgadoci2ElyYqKitDW1gZN01i0hyAHwFIAP4DcSiMJEE+i+Pbt28GEhISu7u7ug6VlZXxxZSUCwSCLjVeJ1gFt3LgRvT09aGhowPDwMBYuXIiUlBRomjYnSaZpGubNm4ekpCQ0NTWBMcajGmBRNDL0VpQA0hWSBIgPEhiGcSMcDntPnDixfcvWrSIvL49boc7ZNUD79u+HzWbDT3/6U1y8eBGZmZkoLCyMaQKriywcDmPBggVwOp1ob2+fLZxLEMkPSEgCxBcJFEV5KxQKZXZ0dKx+9NFHDQDcqheySKBpGjZv3ozCoiJcuHABZ8+cwfj4OIQQUFUViYmJME0zZgkqKysRCoXQ1dVlieIEAG2QnWSSAHGoipXvfOc7J771rW8Vt1y+XH3gwAEdRMpsElgTJlasWIHdu3fD6/XiyJEjaGhowOXLl1FdXQ232x1ziXRdR0VFBYaGhjA8PAzOuY2ItgCYQiQ/ILWAJED84LXXXhMPPvjgsZMnT9Y2NzeX7du/XwdjyuzKUc45AoEAkpKS8Mgjj+Dq1avo6OiArutYvXo1PB5PbBK1lVyrrq5GV1cXGx8fB+fcRUQPA3AAOA0ZGn1fIcOgv50rxE6ePOnfsGHDoddPnjzx6U99yma32QzO+ZzwqKqqCAQCICKsvuceCCGQnp6O9PT092yiMQwDNpsNn/zkJ5GSkgIiomhk6E8BPIh3tuBISAsQFyTgvb29wfLy8lMXL168Z2RkpGjv3r1mOBzms+cHWVEim82Gn/zkJwiHw1izZs2cfmKLBFZ4VFVVtLa2Wj3FDIANwE+lFZAEiDsSjI2NeTds2PDCKy+/XOL1epdu277dNE1zjjDWdR0FBQWoO38e3V1dyMnJQWlpKaytNTGzHI0MLVq0CH6/Hzdv3oy2ENBiAH0AmiDrhSQB4tAShInopYcffvje1suXS3bu3GnabDZuzRkSQsDpdMLtduPll17CwMAAysrKkJaWBk3TYk9mWQPDMFBRUYHBwUFLFDMiuh+RGUPXpSWQGiCeIAAonHPjz/7sz7508uTJmQP79yt+n09Y/QOKomBmZgY7d+3C5z//eUxMTOBHP/oRvD4fEhMT4XK5YlMoZjfWP/nkkygoKGDRvEESgO8ikiMQMjIkLUC8WQLlzJkzw+vWrbtSV1e3e3BoyP7YY48Jv9/PgGjlqKbh/vvvR2JiIn7xi1/gzbNnYZomQqEQbDYb3G53TBwbhhFrrG9ubmbBYNBkjCUDWA/gBcjBu5IAcUgCtbe395rb7a6/cuXK3oKCAsfatWspHA7Hmut1XcfmzZuxvLYWTU1NOH/+PC5duoSmpiaUlZXB2mVmJcmSk5NRUlKCtrY2HgqFTMZYXlQUH4dMkkkCxKE7pBqG0SmEqD98+PAj/QMD9lWrViEhISG2kMPr9aK8vBwHDx2C3++3WiUxb948lJSUvKeRJjs7G3l5eWhoaOBEZDLG1gLojYri31QPsOg54LgLa44kAT5gEjDGOm02W0tjQ8OBttZWfujxx0FEzDTNWH7AbrfjwQcfxIULF3Dr1i3U1taioKBgzrCt2YVzbrcbbW1tVs1QNSLjFoO/wcG3Ikk060NaAIn3lwSmaV53OBypXV1da4aHh81t27Zxyw2y2WwIh8NITk5GW1sbLl26hOLiYpSUlMR6iWdHhzRNQ0VFBYLBIOvq6iLOeRoR3UJk/PqvExqdfdNb37sXwOcBzCASZr1roksyCvTBwwTAw+Hwf1UU5dYPnntOfeLxx03GGBwOR8zPF0JgQVERhBCoq6uD1+uFzWaLTZSw6oUYY/D5fNixY4cVGRKc82cBLEakjJr/Gzc+ByAYIPLyPOmqyj/POTsH4OcAPgfgi9ICSHwQYACCRFSvquqjXV1dzsaGBrF7zx5mHX7DMFBaWoqzZ8+is7MTPp8Pq1atilkAq0TayifYbDYsWbKEXblyhXw+n5tzfh8R/eRXRIWU6MEnp6quMYT4qter/S8haC8R5iMyplEAuIbISqe7RgtIAnx4kSEFQK8Q4qKqqvu6u7sdg4OD4sCBA8wwDITDYbjdbmzZsgVX2tpQV1eH9vZ25OTkQFEUhMNhOJ3OGAkMw4DH40FVVRVrb283vV5vjqIoiUR0+F2ukILIjKPUUDj8vwwh/t7ldFRXLip0rlu5xMzOSEXfwAgoElE6DOD1u8kFkgT4cEmgAugSQrytqupjra2tbHJykq1fv54lJibC6/UiJSUF+/btw5KlSzE4MIAf/ehHOHXqFM6dOwdN07B48WLouh4TxYmJiaiqquJXr141Z2ZmVnPOvURkzRdiAExVVe8LBoM/czrsWzetqcGjD28wly9dxEqK5vGczFTUXbrCTSGmAPwHAJPSAkh8oKI4SgLinG++VF9vnnr9dV5RUYGSkhLMzMzExqofPHgQ99xzDxqbmnD79m1MTU1h5cqVsY4ya9iWx+PB0qVLWUtLCwUCgS2c89tEVA+AOOe/Y5rm86nJntzfPfiQsXJpqQIGrmkGYwz41wst4sbNAa4w9hxFepAV3EU1RpIAH50lOENESzjnS4aHh40jhw/z+x94ACUlJfD5fNB1HT6fD9U1NVi0aBF+8uMfwzRNLF68GOnp6bF9xbNIwIqLi9HY2MgNw3iYMVbAGHuGiL6UnpqkfvrAVpGXla74giEwMHDOYJgm/fxYHQuGwiHVZvs9IcTIrNd4V0BGgT4aApjR3/0TQoiXFUVRp6amjE9/6lM4feoUkpKSIkLXbsfIyAiWLVuGNWvXIhwOwxrLaEWGZi/4LioqYnv27CGKhIyeArBD4Vwc2LGB5mWn80AoDCUqup0OB67e6BMTUzOMMfZ9Xddboq7PXVVhKgnw0ZGAotGXQ6Zpvso5V3t6eoxDhw6hobERqamp0HUdQggkJyejvKwMAHDt2jXY7XY4HA7Y7fbYh6IoCAQC2LBhA9u+fTsjIpOITM45T/a4maYb4IxFylY5RyAUolNvNXEAXofD8d9xlxbVSRfoo7+AdACvEdESVVUrNE0z2tvb+UMPPYT09HQEg0EwxpCSkoIXX3gBN2/ehKIoSE1NhdfrxczMDHw+H1wuV0wYV1VVYXBwkA8NDXEAyEpPRlF+DnQjsrcgMcGJ+pbror7lOmeMPWcYxg/vNt9fEiB+LAFHJHb/qhCiknNeOTg4aL722ms8MzMTK1aswNTUFIpLSpCRno7Tp0/jypUreOONN3DhwgXU1dXh7NmzcLlcKC0tha7rAIC33noL4+PjICIkJSagqmIhwmEdNlVBWNPx86N1zB8MQVXVp6K+/105e0gSIM5IQETVnPPyyclJ85VXXuFEhAceeAA+rxfLly/HfevWYWpqCgRgdHQ0to1m4cKFKCkpgdPpxNGjR3H+/HkAQFF+NjavWw6Xww5TCDgddrz8+nlxrauPM8beNE3zr2dFqKQLJPGRkkADcIyI9nHOMxhjxrlz53gwFMK2bdtgmCby8vKwb/9+HDp0CEVFRTh//jx0Xcf69etRUVGBEydO4KWXXgIRYd3KJXh8zwPwJLgQ1gy43U7Ut3Tg+JlLFO0uGwfwD3ezFpQEiD8SBAGcIqKHAKRzzs2LFy7wt+vrUVRYiIKCAkxNTYFzjk2bNqG5uRnt7e0YGRlBd3c3jh49Glnsff9qbN+4GmFNh2masNlUTHv9+PHLpxHWdGsxRx4iq5macZf2GEsCxCcJRgAcAbCQiMo45+bN7m7+05/+FAsWLsS9996LmZkZ6LqOoqIivPrqqxgZGUFvby+ICBtWV2H7plXwB0JgnAFEcDnteKuhHW3Xe8A5Q1JSMsLhMAHYDGAIkZ4CRRJAIh5IoCCyH+BFAFlEtFJVVaHrOjt29CiKioqwevVqBINBlJSUIBQKoe7cOQAM1ZXF2LttHUJhHYyziLIlQFUUtF6/iVuDI8jIyEBNzTLm8XjY9PS0wzCMPQC8iCzru6vcIZkHiE+YURIYAH4PwLcNw+CMMWGaJp5++ml89rOfxcTEBLxeLy63tICIUF2xEAcf3hjdRUBzAvuMMdhVFUSA250IxhiysrJQVVVFnHMB4OsAvoZ3chR3xdmQa3jimwTWIfx9ACVE9CBjzOScK//yox/hzJkzyM7KQmNjIzLTU7B329pIOEfQu7bWAyFNw42eAQDA9PQ0QqEQiAjT09Ms2mtgAvgTxlguEf2HaFSKf9x1gSRA/LtDDIATgDsyYAuMiKAoCgb6+zHQ3w+bTcXuB+9FgtOJ0KwuMiKCKQQSnA4M3B7H4O0xKIqCqakpNDQ0xOaW4p2+YJOIPsUYyyGiz0S1gRq1RNIFkvhI/j4CwHbGsIaIhBDEiSg2e9ThsOHAQ+tRvrAAgWAotqCDiCIj2N0uGKaJsxdbYZiR3caKosAwDOvwAwCKiopQW1urJCcnm0S0lTF2EpHZQ8bHWStKERzfYABsjLFvEmFBfk4GlZfMZ4FgCMGQhvTUJDy+634sLi1CIBiGO8EJm6qAKZFRjOMT07h6ow8/P16Hju5bAIDf++xn8d/+8i/xzDPPYGBgAF1dXfB4PKioqEBCQgKys7M5ERnT09M5AHZFS6tb8TFtkpEuUHxfTqaiKDtN09yUl50unnn8YZ6UmIDhsQkMj0xgXk4GkhLdME0Bu13F1c4+dPQMYGBoFIZpYnzSi0AwBMYV7N69GwcPHcL27dsRDAaRnpGBysWLcfz4cWRkZEBRlNgOs0WLFql2u93s7OwsEkL8mHNeKIT4a7xTL0SSABIfhv9vJxJfVDhn2zesJJfTjqkZH5I9bqSnJEHTdYABN28N41RdIzp7Bt/7B1YUfOcf/gEHDx5EIBDAxMREzH262d0NAHC73bFIEQBriK/i8XjE9evXKRAI/BXnPCyE+B+Y1VwvCSDxgd7+druyS9PMdetXLREViwp5IBiCqiowDBOabsDlcODMxRYcfeNtCCK43QkoLi6Gy5WA7u5ujI6OYklVFbZu3Yqx0YhVUBQFNpsNPp8PjY2NMQLMHtEORAbzpqam8traWrp69aoYHx//BmMsn4j+FJEK1o8FCaQIjk+/X2RmZiZqmvkX8+dlsa3rVyAU1hBZIBlJbCU4HTj9VhMOn75oEmAwxqi4uASZmVnweDzIzc0FAGRnZ0cG7SKyqMO66Q3DgNfrnXPzz3kR0blFqqqyxYsXs/T0dEFEfwTgKCK7jMXHQUNKAsTn34TGx8efsqlqxbb1K0y73caFEACLLOJOTHDizMXLOPav9YIzpgBQiYjNzMwIIoKu6zAMI8YmzjlM04RhGDBNM7KkT1Fiy7sVRZmz0WZ2p1l0lilbunQpz87ONgA8wBj7GYB0vJOwkwSQeN9uf9Pj8aQLIf4g2eOmgtwsFgprsf/pcthx6nwTvXbqAhhjXBD9hIj+GkDvrVu3+PDwsGmNWQeA/v5+BAIBZGZmIjU1FSkpKUhOTkZjYyOCwcg0xcnJSdjt9tjNb7PZYLfboapqjBzRsS0qAIOI1gF4BUDhnU4COVs+/i4koarqCsMwLhTkZSr/8al9CIc02O02hEIaXjpZZ1663KEwxgQRfRmAVc9fhsiEt8ri4mLD7/erw8PDAIB77rkHmzdvhm4YMHQdV69eRV1dHaanpyNCUFVRUlKCrKwsmKaJyclJhMNheL1ehEIhGIYBTdNiVkVRFNM0TQXADQCfAVBn6Rb5J5T4bcUvEKnQpASXw9izdY3+p79/SDz5yGajIC9LB0CMsRlE5nlaj7FF/zsTwC/wTr8xRfcN/1ofiqLM+dzhcJDdbp/ztbS0NLrvvvto4cKFRvRrfs75U7Neyx11qUoLEIcWAEAFgDPRA40EpwOBUNhyUVqJ6HMA3sTcMgXrBnYyxv4ZwKNEZDDG1Ly8vJiLk5ycHJsq4ff70dvbi3A48txZWVl4ZN8+LFmyBIWFhcjPz4emaThfV4evf/3r6O/vR1lZGfLz8yGEwPj4uHnt2jUlmj/4ghDif77rfUgCSPzGyACwizFWGy1NaGGMHRNC/BBA6Fe4HFa2VgHwQwCPMcbEypUrWVpaGtM0LTZkl4hgt9tx8+ZN3LhxA2np6Xj11VexbNkyBIPBmGgmImRnZ+PxQ4fwwgsvoLq6GmlpabHJ1oFAgNra2sjv93PG2PeJ6D8BmLhTXCJJgDsA2dlw374N/y+xFP+WFVEA/HcAf2iz2VBcXGzm5OQoVuTHErymaaKurg6FhYV489y5d6JHs0OjRPjEJz+J83V1WLlyJRISEmJTq6N1RdTR0SFGRkYUxtgFItoLYPhOIIGMAsX35aQCUKKH3/r83xteZS3OIwB/BOABXdeHr127pnR3d5t2u33OTmILfr8fPp8vFj0iIhiGAYfDgcnpaTQ2NCAhISGWNJtNIEVRWGVlpVJYWKgT0T3RCNEdESaVBIhfUNS/N2cdaEt4/jqPtazAaQAPMsau9vX1Kb29vSbnPLaNEgAcDgdmZmbQ19eHjIwMJCQkIC0tDVlZWUhPT8eZN95AMBiEzWabM5HOerzlLhUXF9sWLFhgMMZWMsYOA8iJvv64rTiQpRB3Dhl+E1g3cBsRrWOM/VNnZ+fO8fFxs7S0lLvd7lhvQSAQwF997WswTRO6puHatWsYHx/H7du38fzzz0dMS2RN69ywlaLEdhYwxpCTk6MODAyYmqatZowdI6JdiGydiUt3SGqAuwPW4bMD+DaA37HZbFiwYIFITk7mjY2NmK0N/i3k5+cjNzc3likeHx9HKBSK3KaqirGxMavPwCJfNyLbZ44hDptrJAHuHlgRIuKc/74Q4u8AODjnphBCsVwhzjk8Hg9SU1PBOQdjDJOTkxgeHo65PHOelPPYnrN3f93lcolAIMCjC7+fFkL8Y5QEJuKkpFoS4O4T1jx6AO9jjD1PRLkAjKSkJLWmpibWSWblCiyx29bWhtu3b4NzjpUrV2Lnrl3gnKOmuhqepCSMj4/j+LFj+O53vwvTNJGbm4vKykqMjIyIa9euMV3XGYD/COCbv0YkSxJA4kNxiWoQWYqxxG63mxUVFTwjI4OFw+FYhMjKF9y6dQs3btzAstpaHD58GImJibEaIWvla2JiIvbu2YPjx49j6dKlyMzMBBHB5/NRV1cXJiYmGIBvAPgyfnUuQ0aBJD5wWP55M4A1AP5Z0zSltbWVDQ4OCofDMSdUSkRISEgAACS4XFBVFcPDwxgfH0cgEICmaZienobX60VqaioAxPaZ6bqOhIQEVlVVhby8PIMx9geMsRMAFiIOwqSSAJIEXgCfBvCfhRCBq1ev8q6uLsPy4y03yFrLZJomQASbzRZzlRhjUFUVRISurq6YBpjdZKMoCisvL1ftdrtJRPchUsqx7aMmgSSAJIE1EuVvAGxhjPX09PSoLS0tplXuMHsKBWMMIvq5lQsQQsSiSBZhFFWF3W6HzWaDYRgYGBjA1atXYZqmwjk3EZlLegTAMx8lCWQeQMJa2aQCqCOizYyxv5qent5/+fJls7y8nKempjKrmA6MIdHtfs/yblVVYZomAtEeg1t9fUhISEB/fz/8fv8v0yAi8lD2HcZYuhDia/gImu7lWBQJC1bmeBzAi4yxLE3TVo+MjDDGmKnrOh8bG4N3ZgaJiYnwJCUhGAwiGAxiYmICIyMj+MY3voETx4+DcY7p6WmMj4+jsrISv/v003jqqaew95FHsGfPHkxMTKC3t5dF9YUgogejr+GNqFdyVy7rkIgPcMs15px/HoAP7/QXWLcz2e12yszMpOzsbEpOTibOeaxngDFGycnJ9I/f/z6Njo3R+OQkTUxO0tj4OPkDAXq7vp7cbjcBoKSkJOHxeKwSj2c/7MtZhkElftW5sIru7mGM/Q8iWh31dwRnjFtL+ixhrCgKFEVBKBRCIBDA9ocewk+efx7jY2OxrHE0IQZd17F2zRqMjo5i7dq1UFWV2tvbaXR0lDPGjhPRHwJox6zkndQAEh+2LrD6Ci4Q0SZEklhfBlGiIDIqKiqUrKwsFgqFYofbCo+2tbWBhIDf641FiSyBbA3givldEXHNKisrWWdnpxgYGNgK4CyA/4JI2YZllT6QpJmMAkn8e1EiBZGk1dcQCVs2AVA7OjrY7du3TWt8ijVxwhq9QkTgyi/3YogISvT7rC2YQgiUl5fzrKwsE5HNON9ijH0LkbJq8UGdVUkAiV+HBJa3UAdgE4A/9/l8462trcrk5KTpcDjIGriblJQEAHAnJkJVVeh6ZEWTNY6FiJDgckFEw6aBQCBWmh21IgpjjIQQJhF9dtaQ3g+EBJIAEr+uS2RNiZ4G8BW73b7eMIxftLa2Ku3t7SwUCpkulys2asWTmIj0tDQkJycjJSUFKSkp8Hg8cDgcOH7iBGaiEyl8Pl/MfZqamsLt27dBRGxBQY6Sk5lmENEyxtiriLSIvu+6VWoAif+/1oABUDRNawewzzTNPxoaGvrziYkJd35+vjE9Pa0AYA0NDXj+hRcwNTWFoaEhEBEuXryI8bExNDc3x1ovHQ5HTCQPDQ3BNE0sKV2ATz6yGZquqy8eOWtcvtpdzjn/nBDiK3if64dkFEjit/EeCACpqrrWMIy/AXDvu7TDL4Xb7Ybb7UZ2djZSUlJiDTmNjY1ISXLj85/aA1XhsNtUjI5P09//80sUCms+G7BBj9QvvW95AmkBJH5TWFEZ1TCMOgD3c84/S0T/iYhyGWOCMcYcDgezDnl2djYURYHdbofdbo9ssDFNcM7R19sLwzCw6d5qeNxOeP0hcGbCYbexBJdDhMJakgmsQIQA/P2yApIAEr8tLG0QEkJ8A8DLAP4fAL8jhEBaWpq5dOlSxQqXApHQp67rICI4HA709/dj+PZtzJ+XhZrKYgRCGjhnUFUFEzNeTM34WJRxQ1IES8S1NkCkBfIpIjoEYHRkZETp7+83FUUh6+BbvcUOhwO3h4dx/fp15GSm4fFd90PhSmT8NRFURUHD5Q5DCOKMsSMAXn8/b39A1gJJvP/RIquWpxXAq0KIsvHx8RIhBLPb7abD4eBWyLSzsxNdXV0oW1iATx/YCo/bBd0wIAQh0e3ClY4ecfzsJYWIponoCQCDeJ/rhKQIlvigYEVrOCK7jr+sKMq8tLQ04XK52MTEBPP5fCjKz8bvHtoBlXNouh7ZY5zgxK3BEfH9F49zry8wqCjKE6Zp/is+gIywJIDEhxIpcjqdhaFQ6CsAPmVph9Rkj/rFz+yF3aZCN0woCkeCy4Gu3iHzBz8/qcz4AkFVVbcbhnEGH1D7pNQAEh9GpEgJhUK9AD7NOX+cMXYbgGqaJvmDIdNmV8luV0mYpqhvuW7840+OKDO+gFdRlMejh1+FHL0ucYeDzbpwFwJ4HgA5HXZaVVNOlYsKKdHtsorwehRFuT/6vTJSKfGx0wYW1keJMA1gBkA9B/4k8Z2yBxmkkfjYagNumYXMhIQcl8uVV1ICh3TPJe42a/DuQIyKDzE4I6NAEvGiDyzIXmAJiQ8L/xeHStqu7Eg3RwAAAABJRU5ErkJggg==';
const imageCache=new Map();const iconURL=f=>'assets/icons/'+encodeURIComponent(f)+'?v=185';
function warmIcons(){for(const f of new Set(['tbc_sord.png',...CHARACTERS.map(c=>c.icon)])){const im=new Image();im.src=iconURL(f);imageCache.set(f,im);im.decode?.().catch(()=>{});}}warmIcons();
const portrait=(id,extra='')=>{let c=Game.get(id);return `<img class="portrait ${extra}" src="${h((extra==='summon-large'&&imageCache.get(c?.icon)?.src)||iconURL(c?.icon||'tbc_sord.png'))}" loading="eager" decoding="sync" width="48" height="48" alt="${h(c?.name||'仮アイコン')}" data-portrait>`};
// 画像読み込みエラーは capture で一元処理。画像を差し替えるだけで反映。
document.addEventListener('error',e=>{let im=e.target;if(im.tagName!=='IMG'||!im.hasAttribute('data-portrait'))return;if(!im.dataset.retry&&im.classList.contains('summon-large')){im.dataset.retry='1';im.src=im.src+'&retry=1';return}if(!im.dataset.fallback){im.dataset.fallback='1';im.src=bladeArt}else{im.removeAttribute('data-portrait');im.src='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50"%3E%3Crect width="50" height="50" fill="%23dedbd0"/%3E%3Ctext x="25" y="32" text-anchor="middle" font-size="20" fill="%235b665a"%3E%E5%88%83%3C/text%3E%3C/svg%3E'}},true);
const person=(id,text)=>`<div class="speech" data-speaker="${h(id)}">${portrait(id)}<div class="grow"><div class="name">${h(Game.get(id)?.name||'')}</div><div class="bubble">${h(text)}</div></div></div>`;
const official=text=>`<div class="speech"><div class="official"><svg viewBox="0 0 64 64" role="img" aria-label="政府職員のシルエット"><circle cx="32" cy="20" r="13" fill="#717b73"/><path d="M7 60C8 40 16 34 32 34S56 40 57 60Z" fill="#717b73"/><path d="m26 36 6 11 6-11" fill="#e4e5de"/></svg></div><div class="grow"><div class="name">政府職員</div><div class="bubble">${h(text)}</div></div></div>`;
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
let sizeWarned=false;
function save(){if(sandboxMode)return;let unlocked=s?Save.updateAchievements(s):[];if(unlocked.length&&s&&!titleScreen)toast('実績解除：'+unlocked.map(x=>x.title).join('、'));if(s&&!titleScreen)LifeStats.played(unlocked.length);if(s&&!Save.write(s))toast('保存できません。JSONバックアップを利用してください。');if(s?.ending)Save.remember(s);if(s&&!sizeWarned&&Save.storageBytes()>CFG.saveWarningBytes){sizeWarned=true;toast('保存データが大きくなっています。設定からJSONバックアップを保存してください。')}}
function show(title,html,kind='free',locked=false){Sound205.modal(kind,html);releasePhoto188();cancelAuto();modal.classList.toggle('veil-modal',kind==='pending'&&s?.pending?.type==='veil'&&s.pending.part===2);modal.classList.toggle('spirit-night',kind==='pending'&&(s?.pending?.type==='resonance'||!!s?.pending?.supply));const titleChanged=$('modalTitle').textContent!==title;modalKind=kind;modal.classList.toggle('selection-modal',html.includes('team-picker')||html.includes('history-picker')||html.includes('data-act="beginChat"')||html.includes('data-act="beginOuting"')||html.includes('data-act="duty"')||html.includes('data-act="special"'));modal.classList.toggle('cold-modal',kind==='pending'&&s?.pending?.id==='seasonalCold');modal.classList.toggle('dev-modal',kind==='dev'||kind==='debug');modal.classList.remove('observer-modal','novel-modal');const p=s?.pending;const important=kind==='pending'&&(['scout','name','initial','first','forge','relationship','romanceStory','personal','resonance','missionNotice','anniversary'].includes(p?.type)||p?.type==='lifeScene'&&p.kind==='age'||p?.id==='seasonalCold'||!!p?.managementStage||!!p?.summonedId||!!p?.attack||p?.type==='result'&&(p.manual||/周年|共鳴|顕現/.test(title)||modal.open&&modal.classList.contains('story-modal')));modal.classList.toggle('story-modal',!!important);modal.classList.toggle('talk-modal',kind==='pending'&&!important&&['chat','day','outing','event','routine','spiritWarning','lifeScene','result'].includes(p?.type));modal.classList.toggle('bank-game',kind==='pending'&&!!p?.board);modal.classList.toggle('compact-puzzle',kind==='pending'&&(!!p?.board||!!s?.pending?.puzzle||s?.pending?.type==='journey'));modal.classList.toggle('short-game',kind==='pending'&&(!!p?.board||p?.type==='journey'||!!p?.puzzle||!!p?.miniSummary||['first','forge'].includes(p?.type)));modal.classList.toggle('forge-fit',kind==='pending'&&['first','forge'].includes(p?.type));modal.classList.toggle('scout-modal',kind==='pending'&&s?.pending?.type==='scout');$('modalTitle').textContent=title;const keep=p?.puzzle?.kind==='investigationMatch'&&kind==='pending'&&modal.open&&!titleChanged&&body.querySelector('.investigation-match');const markup=html+(sandboxMode&&kind==='pending'&&devTrial?`<div class="dev-trial-tools"><small>独立試遊（保存なし）</small>${btn('同じ場面を最初から','devRetry')}${btn('確認画面へ戻る','devBack')}${btn('本編に戻る','devExit')}</div>`:'');let kept=false;if(keep){const temp=document.createElement('template');temp.innerHTML=markup;const next=temp.content.querySelector('.investigation-match');if(next&&body.querySelector('.speech')?.dataset.speaker===p.team[0]){keep.replaceWith(next);kept=true}}if(!kept){body.innerHTML=markup;format194(body)}colorSpeakers();modal.classList.toggle('short-scene',kind==='pending'&&(!!p?.mini||p?.type==='lifeScene'&&p.kind==='invite'));modal.classList.toggle('bond-fit',kind==='pending'&&['relationship','resonance'].includes(p?.type));close.hidden=false;close.textContent=kind==='pending'&&p?.type!=='result'&&!(p?.type==='chat'&&p.round>=2)?'一旦閉じる':'閉じる';close.setAttribute('aria-label',close.textContent);theme193(title,kind,p,html);modal.dataset.game=body.querySelector('.rebuild-game')?'rebuild':body.querySelector('.raid-card-game')?'defense':p&&['journey','sortieOffer','mission'].includes(p.type)||body.querySelector('.team-picker')?'field':'';const wasOpen=modal.open;if(!wasOpen)modal.showModal();if(titleChanged||!wasOpen||kind==='dev'||kind==='debug'){body.scrollTop=0;modal.scrollTop=0;}}
function colorSpeakers(){const rows=Array.from(body.querySelectorAll('.speech[data-speaker]')),ids=Array.from(new Set(rows.map(n=>n.dataset.speaker)));for(const n of rows){const i=ids.indexOf(n.dataset.speaker);n.dataset.speakerTone=String(i%4);if(ids.length<2)continue;const b=n.querySelector('.bubble');if(b){b.style.setProperty('background',(['#f7e4cc','#dceafa','#d8eee2','#efdef3','#f9dce1','#e3e5fa'][i]||('hsl('+((i*137)%360)+' 60% 89%)')),'important');b.style.setProperty('color','#2e2431','important')}}}
function hide(){Sound205.modal();releasePhoto188();modal.classList.remove('spirit-night');cancelAuto();cancelHold();if(modal.open){modal.close();cooldownUntil=Date.now()+CFG.modalDelay}modalKind='';}
function dismiss(){if(sandboxMode&&['trialAchievements','trialEncounters'].includes(modalKind)){debugSection='home';developerMenu();return}if(sandboxMode&&modalKind==='audio205'){developerMenu();return}if(sandboxMode&&modalKind==='lab'){developerMenu();return;}if(animating)return;if(sandboxMode&&devTrial&&modalKind==='pending'){devBack();return;}if(sandboxMode&&modalKind==='debug'&&devReturnProfile){devProfile(devProfileId,devProfileTab);return;}if(replayBook){const id=replayBook;if(modalKind==='novel'){replayList(id);return;}replayBook=null;novelView=null;sword(id);return;}if(modalKind==='novel'&&novelView?.focus>=0){novelFinish();return;}if(autoReading&&(modalKind==='novel'||modalKind==='readingNotice')){autoReading=false;novelView=null;hide();return;}if(modalKind==='novel'&&sandboxMode){if(devReviewOrigin)devReviewBack();else devProfile(novelView?.id||devProfileId,'romance');return;}cancelAuto();if(sandboxMode&&modalKind==='dev'){if(devInspectKey){devInspectKey=null;developerMenu();}else if(devReturnProfile){debugSection='profiles';developerMenu();}else if(debugSection!=='home'){debugSection='home';developerMenu();}else exitDev();return}if(sandboxMode&&modalKind==='debug'){developerMenu();return}if(modalKind==='pending'&&s?.pending?.type==='result'){if(Game.resolve(s,0))resolved();return}if(modalKind==='pending'&&s?.pending?.type==='chat'&&s.pending.round>=2){if(Game.endChat(s))resolved();return}if(modalKind==='pending'&&s?.pending){if(s.pending.type==='name')draftName=$('saniwaName')?.value||'';suspended=true;hide();save();render();return}hide();}
function sync(){save();render();if(sandboxMode&&devTrial&&!titleScreen){app.insertAdjacentHTML('afterbegin',`<div class="dev-trial-tools"><small>独立試遊（保存なし）</small>${btn('同じ場面を最初から','devRetry')}${btn('確認画面へ戻る','devBack')}${btn('本編に戻る','devExit')}</div>`);}if(!titleScreen&&s?.pending&&!suspended&&!animating)pending();else if(!s?.pending&&modalKind==='pending')hide();}
let deferredEvent=null;
function schedulePending(){const d=deferredEvent;if(!d)return;setTimeout(()=>{if(deferredEvent!==d)return;if(s!==d.life||s?.pending!==d.pending||titleScreen){deferredEvent=null;return;}if(modal.open||d.wasRunning&&!running)return;deferredEvent=null;suspended=false;pending();},Math.max(0,cooldownUntil-Date.now()));}
function resolved(){suspended=false;deferredEvent=null;if(sandboxMode&&devTrial&&!s?.pending&&!s?.ending&&!['play','new','birth'].includes(devTrial.key)){devBack();return;}if(s?.pending?.type==='result'){save();render();pending();return}const wasRunning=running;hide();cooldownUntil=Math.max(cooldownUntil,Date.now()+CFG.modalDelay);if(s?.pending){suspended=true;deferredEvent={life:s,pending:s.pending,wasRunning};save();render();schedulePending();return}save();render();if(s?.missionNotice&&!s.exile){const life=s;setTimeout(()=>{if(s===life&&(!wasRunning||running)&&!s.pending&&!titleScreen&&!modal.open&&!suspended&&Game.notice(s))sync()},CFG.modalDelay)}}
function metric(k,v){return `<div class="metric"><span>${h(k)}</span><strong>${h(v)}</strong></div>`}
window.lifeStage193=stage192;
function stage192(t,x){
 const id=x.id,r=x.relationship||{},route=t.readerTrack?.choices?.[id];
 if(route==='book'&&Novel.data[id]){
  const p=Novel.progress(id,t),n=p.completed.length,stage=Math.max(1,...p.completed.map(i=>Novel.data[id][i]?.stage||0));
  if(!n)return '恋刀ルート　好意へ（0/'+Novel.data[id].length+'話）';return '恋刀ルート　'+['好意','恋慕','恋刀','婚姻'][stage-1]+'（'+n+'/'+Novel.data[id].length+'話）'
 }
 if(route==='loyal'||r.route==='loyal'){
  const n=Math.min(6,Math.max(r.chapter174||0,r.progress||0));
  if(!n)return '忠臣ルート　相棒へ（0/6話）';return '忠臣ルート　'+(n<=2?'相棒':n<=4?'懐刀':'忠臣')+'（'+n+'/6話）'
 }
 return ''
}
const notice193={"kashuu_kiyomitsu": "主、手入れの順番、そろそろ決めてくんない？", "kasen_kanesada": "主、手入れの必要な者がいるよ。先にそちらを頼めるかい。", "mutsunokami_yoshiyuki": "主、手入れを頼むぜよ。これじゃあ出陣は無理じゃき。", "yamanbagiri_kunihiro": "……主。手入れが先だ。今のままでは戦えない。", "hachisuka_kotetsu": "主、部隊を見てきたよ。出陣の前に手入れを頼みたい。", "imanotsurugi": "あるじさま、おていれをおねがいします。これじゃあ、いくさにはいけません。", "jikkyuu_mitsutada": "ねえ、君に診てもらいたいんだ。手入れの時間、取れるかな。", "hizen_tadahiro": "おい、手入れが要るぞ。このままじゃ戦えねえ。", "sasanuki": "ちょっと待った。出陣の前に、手入れしとこっか。", "heshikiri_hasebe": "主、出陣に堪えぬ状態です。手入れのご指示をいただけますか。", "tsurumaru_kuninaga": "こいつはいけないな。次の出陣の前に、手入れを頼むぜ。", "ookurikara": "……先に手入れだ。無理に出せば折れるぞ。", "tomoegata_naginata": "主、手入れを要する者がいる。支度は俺がしよう。", "ookanehira": "主、まずは手入れだ！　万全の状態で戦わせろ。", "souza_samonji": "このまま戦に出すおつもりですか？　先に手入れをお願いしますよ。", "shokudaikiri_mitsutada": "戦に出るなら、まず手入れだね。僕も準備を手伝うよ。", "uguisumaru": "手入れが要るな。急いで戦に出ても、いいことはないぞ。", "mikazuki_munechika": "主よ、まずは手入れを頼めるか。無理は禁物だぞ。", "goke_kanemitsu": "ねえ、今ちょっといい？　手入れのことで、キミにお願いがあるんだ。", "himetsuru_ichimonji": "主、ちょっといい？　……手入れ、先にしてほしいんだけど。", "ichimonji_norimune": "お前さん、手入れを忘れちゃいないかい。これじゃあ戦に出せんぞ。", "nansen_ichimonji": "主、手入れを頼むぜ。さすがにこのままじゃ……にゃ。", "yamanbagiri_chougi": "主、手入れが必要だ。今の状態では出陣を許可できないね。", "yamatonokami_yasusada": "ねえ、出陣の前に手入れをお願いしてもいい？　無理はさせたくないんだ。"};
function mask193(id,name,text){
 return '<div class="speech"><span class="shadow193">'+portrait(id).replace(/alt="[^"]*"/g,'alt=""')+'</span><div class="grow"><div class="name">'+h(name)+'</div><div class="bubble">'+h(text)+'</div></div></div>'
}
const sani200=new Set(['……昨夜は、どうやって隠してくれたっけ','……もう一個、食べたい？','いつも、ここにいてくれるね','おはよう、大包平','明日の厨当番、朝から忙しくなりそう？','鮭の西京焼き！','湯、冷めちゃうよ','……まだ夜だよ？','ごっちん、これ、二人の好きな味ばっかり','南泉、今ので三度目だよ']);
function prose193(id,text){
 return String(text).split('\n').map(line=>/^「.*」$/.test(line.trim())?(sani200.has(line.trim().slice(1,-1))?player194(line.trim().slice(1,-1)):person(id,line.trim().slice(1,-1))):supplyText(line)).join('')
}
function theme193(title,kind,p,html){
 const raid=p?.attack||p?.raidRecovered||p?.type==='farewell'||/襲撃|防衛|本丸防護|運命の札/.test(title);
 const isTalk=kind==='pending'&&!p?.board&&(!p?.puzzle||raid||p.type==='audit191')&&!['journey','first','forge','initial'].includes(p?.type);
 modal.classList.toggle('dialog193',isTalk);
 modal.dataset.audit=isTalk&&p.type==='audit191'?String(p.stage>=24?24:p.stage>=18?18:p.stage>=12?12:6):'';
 modal.dataset.unrest=isTalk&&p.type==='revolt190'?'12':isTalk&&p.type==='appeal190'?String(p.stage):'';
 const light200=isTalk&&p?.supply&&SPIRIT_NIGHTS[p.supply.who]?.[p.supply.variant]?.lights?.[p.supply.index];
 const veilLight=isTalk&&p.type==='twin12'?(p.cut?'veil-sunset':'veil-dusk'):isTalk&&p.type==='veil'?(p.part===0?'veil-gold':p.part===1?'veil-apricot':p.cut?'veil-sunset':'veil-dusk'):'';
 modal.dataset.shade= !isTalk?'':veilLight||light200|| (raid?'raid':p.type==='revolt190'||p.type==='appeal190'?'revolt':p.type==='resonance'||p.supply?'night':p.type==='audit191'||p.type==='scout'||p.type==='name'||p.type==='missionNotice'?'ink':p.type==='spring'||p.type==='last191'?'rose':'paper');
 if(isTalk){
  modal.classList.remove('scout-modal','cold-modal','bond-fit','short-scene','talk-modal','story-modal','veil-modal');
  if(raid||p.type==='audit191')modal.classList.remove('compact-puzzle','short-game');
  for(const el of body.querySelectorAll('.novel-paper,.night-scene,.spring187,.veil-prose,.cold-paper,.dark190,.signal191,.arrival-answer,.last-body,.raid-card-game,.washi-card,.last-scene,.night-reply,.appointment-letter'))el.classList.add('prose193');
 }
}
function tone193(e){if(e.key==='kamikakushi')return 'dusk193 veil-record';return ['audit','escape','distrust','crisis','illness'].includes(e.key)?'dusk193':'dawn193'}
window.exportPage193=t=>page192(t===s?endingSample104(t):t);
function page192(t){
 const e=t.ending,k=e.key,d=e.exile||e,r=e.r,a=e.audit,v=k==='kamikakushi',name=id=>Game.get(id)?.name||'記録なし';
 const end=e.depart??e.exile?.start??r?.at??t.month;
 const rows=[['審神者',t.name],['所属',t.province?t.province+'本丸':'未配属'],[v?'失踪時':k==='chapter'||k==='retire'||k==='succession'?'記録時':'享年',Math.floor(t.month/12)+'歳'],['結末',e.reason]];
 if(t.appointed!=null)rows.push(['就任時',Math.floor(t.appointed/12)+'歳'],['在任期間',Math.max(0,Math.floor((end-t.appointed)/12))+'年'+Math.max(0,(end-t.appointed)%12)+'か月']);
 const initial=e.initial||t.initial,near=e.attendant||a?.near||e.exile?.who||t.near;
 if(initial)rows.push([e.heirId||t.heirId?'初期刀（継承）':'初期刀',name(initial)]);
 if(near)rows.push(['最後の近侍',name(near)]);else{const old=t.moments192?.find(([l])=>l==='最後の近侍');if(old)rows.push(old)}
 if(v)rows.push(['同時失踪',e.partners?.length===2?e.partners.map(name).join('・'):name(e.partner)],['生存状況','不明'],['捜索状況','終了']);
 if(k==='hundred')rows.push(['恋刀',name(e.partner)],['共に過ごした年月',e.span]);
 if(a)rows.push(['解任時',date189(e.depart)],['政府保護',a.count-(a.route==='B'?1:0)+'振り']);
 if(r)rows.push(['謀反発生',date189(r.at)],['首謀者',name(r.lead)],['不信',r.bad+'／'+r.count+'振り'],['結束',String(r.unity)]);
 if(e.exile)rows.push(['退避時',date189(end)],['本丸被害','壊滅・残存 0振り']);
 const items=(t.moments192||life192Rows(t)).filter(([l])=>!['就任','初期刀','初期刀（継承）','最後の近侍'].includes(l));
 if(!v||t.layoutTrial)rows.push(...items);
 const rankRow=rows.find(r=>r[0]==='霊力');
 if(rankRow)rankRow[1]=String(rankRow[1]).replaceAll('霊力ランク','').replace(/(梅|椿|菖蒲|藤|桜|月下美人)(?!（)/g,m=>m+'（'+CFG.ranks[CFG.flowers.indexOf(m)]+'）');
 else if(t.rank!=null)rows.push(['霊力',CFG.flowers[t.rank]+'（'+CFG.ranks[t.rank]+'）']);
 const para=x=>x?'<p>'+h(String(x))+'</p>':'';
 const part=(title,content)=>content?'<section><h3>'+h(title)+'</h3>'+content+'</section>':'';
 const summary=rows.map(([l,x])=>'<div class="'+(['忠臣','七歳の思い出'].includes(l)||Math.max([...String(x)].length,l.length)>8?'long197':'short197')+'"><dt>'+h(l)+'</dt><dd>'+h(String(x))+'</dd></div>').join('');
 const letters=(d.entries||[]).map(z=>'<small>'+date189(z.month)+'</small>'+para(z.text)).join('');
 const days=(e.epilogue||[]).flatMap(x=>x.records||[]).map(m=>'<small>'+h(m.stamp)+'</small>'+para(m.text)).join('');
 const scene=a?para(a.text)+person(a.who,a.line):r?person(r.lead,r.quote)+para(r.aside)+(r.who?person(r.who,r.pledge):'')+para(r.text):e.last191?record191(t):'';
 const fate=({retire:'新任の審神者に鍵を託し、本丸を後にした。',succession:'新任の審神者が本丸を引き継いだ。',chapter:'日誌にはまだ白い頁が残っている。明日もこの本丸で、新しい一日が始まる。',age:'時の政府が新任の審神者を遣わし、本丸日誌は新たな手に渡った。',illness:'新任の審神者が本丸を引き継ぎ、皆と日誌の続きを記した。',crisis:'時の政府の手配で、新任の審神者が本丸を引き継いだ。',distrust:'時の政府は本丸を解体し、事件の記録を封じた。',audit:'時の政府は本丸を解体し、残る刀剣男士を保護した。',escape:'本丸は壊滅し、時の政府はその跡地を封鎖した。',hundred:'本丸は新任の審神者に託された。',kamikakushi:'時の政府は本丸を封鎖。その後、解体の手続きが取られた。'})[k];
 const after=['retire','succession','chapter','age','illness','crisis'].includes(k)?(/新任|解体|後任の審神者/.test(e.after||'')?e.after:fate):fate;
 return '<article class="record193 '+tone193(e)+'"><header><small>刃のまにまに　／　人生の記録</small><h2>'+h(e.title)+'</h2>'+para(e.pledge)+para(e.text)+'</header>'+part('本丸の歩み','<dl class="steps197">'+summary+'</dl>')+part('心に残る日々',para(Game.recap204(t)))+scene+(days&&!v?'<details><summary>本丸日誌をたどる</summary>'+days+'</details>':'')+(letters?'<details><summary>現世の日誌をたどる</summary>'+letters+'</details>':'')+part(k==='chapter'?'明日へ':'本丸のその後',para(after)+((e.partner||a)&&e.after!==after?para(e.after):''))+'</article>'
}
function tag(x){return stage192(s,x)||[Game.relationName(x,s),Game.romanceName(x)?'物語：'+Game.romanceName(x):''].filter(Boolean).join(' ／ ')|| (x.trust>=80&&x.affection>=75?'深い絆':x.trust>=65?'頼れる仲間':x.affection>=50?'気心の知れた間柄':'少しずつ知り合う間柄')}
function timeLabel(){return s.appointed===null?`${Game.age(s)}歳`:`就任${Game.years(s)+1}年目・${Game.seasons[Game.season(s)]}`}
// Title screen only. Existing game and record actions are reused.
const titleIcons={archive:'<path d="M4 4h7a2 2 0 0 1 2 2v14a3 3 0 0 0-3-2H4zM20 4h-5a2 2 0 0 0-2 2v14a3 3 0 0 1 3-2h4z"/>',encounters:'<path d="M12 12c-5-1-7-5-4-8 3-2 5 1 4 4 1-3 4-6 6-3 2 3 0 6-4 7 4 0 6 3 4 6-3 3-5 0-6-4-1 4-4 6-7 4-2-3 2-6 7-6z"/><circle cx="12" cy="12" r="1"/>',achievements:'<path d="M8 3h8v7a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 2v5m-4 2h8"/>',saveMenu:'<path d="M5 3h12l4 4v14H3V3zM7 3v6h10V3M7 21v-8h10v8"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/>',updateLog:'<path d="M3 12a9 9 0 1 0 3-7M3 4v6h6m3-4v6l4 2"/>'};
function titleTile(action,label,detail='',disabled=false){return `<button type="button" class="title-tile" data-act="${action}" data-arg="" ${disabled?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${titleIcons[action]}</svg><span>${h(label)}</span>${detail?`<small>${h(detail)}</small>`:''}</button>`;}
function renderTitle(){app.innerHTML=`<section class="title-home" aria-label="タイトルメニュー"><div class="title-intro"><span class="title-flower" aria-hidden="true">❀</span><div class="title-kicker"><span>春夏秋冬</span><span class="title-diamond">✧</span><span>縁の年代記</span></div><h2 class="title-logo">刃のまにまに</h2><span class="title-subtitle">巡る季節、結ばれる縁。</span><p>ある人間の誕生から、審神者として過ごす年月まで。刀剣男士たちとの日常を、あなたの選択で紡いでいきます。</p></div><div class="title-main-actions">${s?`<div class="title-last-record">前回の記録：${h(s.name)} ／ ${Game.age(s)}歳</div>${btn('前回の続きから','resume','','primary wide title-pill')}`:''}${btn('新しい人生を始める','newLifeSetup','',`${s?'':'primary '}wide title-pill`)}</div><nav class="title-tools" aria-label="記録と補助機能">${titleTile('archive','人生記録',Save.archive().length+'件',!Save.archive().length)}${titleTile('encounters','刀剣記録',Save.encounters(s).length+' / '+Game.chars().length)}${titleTile('achievements','実績',achievementCatalog().filter(x=>Save.achievements()[x.id]).length+' / '+achievementCatalog().length)}${titleTile('saveMenu','セーブ管理')}${titleTile('help','遊び方')}${titleTile('updateLog','更新履歴')}</nav><small class="title-version">v1.0.4</small></section>`;}
function newLifeSetup(){if(sandboxMode)return;show('新しい人生を始める',`<div class="stack title-new-options"><p>新しい人生の設定を選んでください。</p><label class="check"><input type="checkbox" id="newPeace">穏やかな人生モード（突発的な死去を無効）</label>${s?'<p class="hint">現在の人生を上書きする前に確認します。必要に応じてセーブ管理からバックアップを作成してください。</p>':''}${btn('新しい人生を始める','new','','primary wide')}${btn('キャンセル','close','','wide')}</div>`,'free');}
function portableBackup(){
 if(sandboxMode)return;
 let text;
 try{text=Save.backupText(s)}catch{toast('書き出しの準備ができませんでした。');return}
 const canShare=typeof File==='function'&&typeof navigator.share==='function';
 show('セーブを書き出す','<div class="stack"><p>アプリ内で保存できないときは「引き継ぎ用にコピー」を使えます。Chromeで同じゲームを開き、セーブ管理から「貼り付けて読み込む」を選んでください。</p>'+
 btn('引き継ぎ用にコピー','backupCopy','','primary wide')+btn('JSONファイルを保存','backupDownload','','wide')+(canShare?btn('ファイルを共有・保存','backupShare','','wide'):'')+
 '<div id="backupHint" role="status"></div><details id="backupManual"><summary>手動でコピーする</summary><textarea id="backupRaw" readonly aria-label="引き継ぎ用JSON" style="box-sizing:border-box;width:100%;height:7rem;font-size:16px"></textarea>'+btn('全文を選択','backupSelect','','wide')+'</details><small>審神者名や日誌を含みます。SNSには投稿せず、自分の端末に保存してください。引き継ぎを確認するまで元の画面は残してください。</small>'+btn('閉じる','close','','wide')+'</div>','free');
 const area=$('backupRaw');area.value=text;
}
function manualSelect(){
 $('backupManual').open=true;
 const area=$('backupRaw');area.focus();area.select();area.setSelectionRange(0,area.value.length);
 $('backupHint').textContent='下の欄を長押しし、全文をコピーしてください。'
}
async function backupAction(a){
 if(sandboxMode||!$('backupRaw'))return;
 const text=$('backupRaw').value,hint=$('backupHint');
 if(a==='backupSelect')return manualSelect();
 if(a==='backupCopy'){
  hint.textContent='コピーできない場合は「手動でコピーする」を開いてください。';
  try{await navigator.clipboard.writeText(text);hint.textContent='コピーしました。Chromeの「セーブ管理」で貼り付けてください。'}catch{if($('backupRaw'))manualSelect()}
  return
 }
 const blob=new Blob([text],{type:'application/json'});
 hint.textContent='保存先が開かないときは「引き継ぎ用にコピー」をお使いください。';
 try{
  if(a==='backupDownload'){Save.download('yaiba-save.json',blob);return}
  const files=[new File([blob],'yaiba-save.json',{type:blob.type})];
  if(navigator.canShare&&!navigator.canShare({files}))throw Error();
  await navigator.share({files});hint.textContent='共有先でファイルが保存されたか確認してください。'
 }catch(e){hint.textContent=e.name==='AbortError'?'共有を中止しました。':'この環境でファイルを渡せない場合は、コピーをご利用ください。'}
}
function pasteDialog(){
 if(sandboxMode)return;
 show('貼り付けて読み込む','<div class="stack"><p>元の画面でコピーしたJSONを、下の欄に長押しして貼り付けてください。</p><textarea id="restoreText" aria-label="引き継ぎ用JSON" autocapitalize="off" autocomplete="off" spellcheck="false" style="width:100%;box-sizing:border-box;height:9rem;font-size:16px"></textarea><div id="restoreHint" role="status"></div>'+btn('読み込む','restorePaste','','primary wide')+btn('キャンセル','close','','wide')+'</div>','free')
}
async function restoreBackup(file){
 if(sandboxMode||!file)return;
 try{
  if(file.size>8e6)throw Error('ファイルが大きすぎます');
  const data=JSON.parse(await file.text());
  if(data?.format!=='yaiba-v61'||!(data.save===null?data.reading?.version===1:Array.isArray(data.save?.swords)&&Array.isArray(data.save.logs)&&Number.isFinite(data.save.month)))throw Error('引き継ぎ用のJSONを確認してください。');
  if(data.save&&s&&!await ask195('今の人生を読み込んだデータで置き換えますか？'))return;
  s=await Save.import(file);titleScreen=Save.lastImportReadingOnly||!s;suspended=false;tab='home';hide();
  if(titleScreen){running=false;clearInterval(timer);render()}else{startLifePlayback();sync()}
  toast('読み込みました')
 }catch(err){
  const msg=err instanceof SyntaxError?'JSONの一部が欠けています。元の画面から全文をコピーし直してください。':'読み込めません：'+err.message;
  if($('restoreHint'))$('restoreHint').textContent=msg;else toast(msg)
 }
}

function titleSaveMenu(){if(sandboxMode)return;show('セーブ管理',`<div class="stack title-new-options"><p>JSONバックアップの読み込み・書き出しができます。</p>${btn('セーブを読み込む','import','','wide')}${btn('貼り付けて読み込む','pasteJSON','','wide')}${btn('バックアップを書き出す','exportAll','','wide')}${btn('閉じる','close','','wide')}</div>`,'free');}
// 公開を決定した項目のみ掲載。開発履歴とは別に管理する。
function publicHistory100(){
 show('更新履歴',`<div class="title-update-log">
 <article class="title-update-latest"><small>最新の更新</small><h3>v1.0.4</h3><p>髭切・膝丸・雲生・数珠丸恒次の四振りを追加しました。</p><p>人生の記録を読みやすく整えました。今回初めて解除した実績と、終幕を迎えた人生での達成率を表示します。保存画像は実績の手前までになります。</p></article><article><h3>v1.0.3</h3><p>Androidのアプリ内ブラウザでJSONを保存できないときは、コピーして引き継げるようになりました。</p><p>どのプレイテンポでもAUTOを切り替えられます。</p><p>特殊な出会いを辞退しても、5年後以降に条件を満たすと一度だけ機会が戻ります。</p><p>実績の集計通信をまとめ、更新できないときも前回の数値と取得日時を表示します。</p></article><article><h3>v1.0.2</h3><p>実績一覧で全体の解除率を、人生記録でその実績を達成した人生の割合を確認できます。どちらの画面でも、末尾に終幕を迎えた人生の累計が表示されます。</p></article><article><h3>v1.0.1</h3><p>五振りの刀剣男士に、特別な出会いを追加しました。時の政府からの便りや、出陣先での発見がきっかけになることも。手がかりは「刀剣記録」でご覧いただけます。</p></article>
 <article><small>初公開</small><h3>v1.0.0</h3>
 <p>『刃のまにまに』の初公開版が完成しました。審神者になる前の幼い日々から、刀剣男士と過ごした人生を振り返るところまで、ひとつの人生を通して遊べます。</p></article>
 <h3>実装完了</h3>
 <article><h3>審神者への道</h3><p>出自と生まれた土地、幼少期の選択、刀剣男士との縁、スカウト、本丸継承、初期刀の選択、初鍛刀</p></article>
 <article><h3>本丸での日々</h3><p>近侍の任命、鍛刀・特別鍛刀、手入れ、馬当番・畑仕事、贈り物、万屋への外出、現代遠征</p></article>
 <article><h3>35振りの刀剣男士との物語</h3><p>日常会話、縁のきっかけ、近侍の節目、季節や周年の出来事</p><p>忠臣の物語は全35振り、恋刀の物語は30振りに実装しました。</p></article>
 <article><h3>部隊の指揮と本丸の守り</h3><p>部隊編成、出陣・遠征、調査方針の選択、特命調査、活動報告、政府監査、本丸防衛、結界再構築</p></article>
 <article><h3>人生の結末と記録</h3><p>選択や絆で変わる複数のエンディング、本丸日誌、刀帳、刀剣記録、実績、人生記録の振り返りと画像保存</p></article>
 <article><h3>遊びやすさと音の設定</h3><p>進行速度の変更、オート進行、BGM・効果音、セーブデータの書き出しと読み込み</p></article>
 </div>`,'free')
}
function devHistory100(){
 if(!sandboxMode)return;
 const entries=[
 ["v1.0.4","非公開修正・月の満ちる夜","依頼と再提示は秋。手動で話した5振り、景趣変更とご馳走各3回、広間・縁側・厨の手動選択、信頼度50以上の在籍3振りが必要。","受諾後は季節不問。結束上限でも未入手時はご馳走3回まで可。旧データは手動会話記録・日誌から復元可能な分を反映。場所は更新後から記録。"],
 ["v1.0.4","非公開修正・三日月宗近の手動会話","広間・縁側・厨を自分で選び、日常イベントが開始された時点で手動会話に1回加算。見守るだけの場面も対象。","自動選択・自然発生・一覧表示・再開では加算しない。既存の個別会話の判定と必要回数は維持。"],
 ["v1.0.4","非公開修正・自由時間の進行停止","内番・外出・個別会話で本文と選択肢、返答の揃った候補だけを使用。候補不足時はその予定の自動選択を止め、自由時間を維持。","読み込み時に未回答の壊れた会話を検出し、該当する日誌の不正な見出しを除いて予定選択に復帰。"],
 ["v1.0.4","非公開修正・日誌と終幕の表示確認","四振りの誘い重複を整理。旧台詞と場面・話者が一致する日誌を補正。全体の集計値を3時間ごとに再取得。","終幕試遊は長い忠臣欄と七歳の思い出を連続表示。試遊実績は未送信。画像保存時も折り返しと列幅を保持。"],
 ["v1.0.4","非公開修正・本丸の日常会話","髭切・膝丸・雲生・数珠丸恒次の7場面に専用の第一声と3通りの返答を追加。別の誘いの流用を防止。","小さな祝い／炊きすぎたご飯／似た履物／包み紙の工夫／花瓶が足りない／日向の取り合い／冷めたお茶。修正前の選択待ちも再開時に補正。"],
 ["v1.0.4","非公開修正・先を歩くのは","手燭の場面を夕餉前の散歩に変更。再会を喜ぶ兄弟の会話を全三分岐で再執筆。","特殊な出会いから二振りが揃った後を選択。発生条件・選択番号は維持。"],
 ["v1.0.4","非公開修正・両岸の紋様と源氏の結末","五つの縁を廃止。ふたつの誓いは兄弟とともに境を越えた場合のみ。旧実績と集計を分離。","初回2組・追加3組。外れは0.75秒後に伏せる。拾得報告を短縮。先を歩くのは全3分岐を書き直し、相談・顕現・神隠しの審神者の返事を共通表示。"],
 ["v1.0.4","非公開修正・検非違使の調査","初回の入電を短縮。初回と追加の調査を部隊編成、専用札三枚、紋様合わせの順に変更。単独出陣の文面を調整。","特殊な出会いから初回・追加を試遊。戦闘失敗や途中帰還時は翌月から鍛刀所で再調査。旧進行中の戦闘と盤面にも対応。"],
 ["v1.0.4","非公開修正・就任前の選択肢と刀剣記録","効果のない選択肢を末尾へ移動。選択番号は維持。雲生・数珠丸恒次の通常入手ヒントを削除。全解放表示は保存対象外。","試遊の設定から刀剣記録を確認。特殊な出会いに源氏の入電と両順の相談を統合。通達・戦闘・紋様・顕現の表示を共通化。真名・神隠しの各兄弟から恋刀別に試遊。"],
 [
  "v1.0.4","四振り追加・源氏の調査・終幕","全39振り。通常二振り、検非違使二振り。鵜飼・青江・天下五剣・源氏の題材、忠臣24話と恋刀32話、兄弟の神隠し、謀反差分を接続。","特殊な出会いから入電と両順序を試遊。実績は人生集計を使用。今回初解除を保存し、PNGから実績と累計を除外。集計側の許可IDも更新。"],[
  "v1.0.3",
  "刀剣記録・終幕・開発履歴",
  "特殊入手5振りも未確認時は「？？？」。刀派と入手ヒントは保持。過去の人生で出会った刀は従来どおり名前を表示。",
  "三日月宗近の未確認カードにヒントだけが残ることを確認。人生記録は左右の余白、本丸のその後から実績までの間隔、保存・共有のボタン配置を確認。裏履歴は版別に開閉。公開履歴の追加なし。"
 ],
 [
  "v1.0.2",
  "実績集計・引き継ぎ・試遊",
  "端末の集計値を保持。更新は約6時間、まとめ送信は約30分を目安にし、失敗時は再送。裏コマンドの試遊を集計から除外。",
  "実績と終幕の累計、裏のブラウザ数を確認。試遊の霊力SS、実績全解除の表示、長義の一人称「俺」、セーブ共有と貼り付けも確認。"
 ],
 [
  "v1.0.1",
  "特殊入手の案内・音声",
  "特殊入手を公開履歴で案内。音声の再開と読み込み失敗時の再生処理を調整。",
  "設定で音の確認を実行。音量を変え、他アプリから復帰して再生を確認。"
 ],
 [
  "v1.0.0",
  "初公開・神隠し・SS・特殊入手",
  "近侍の節目と縁のきっかけに35振りの返事を追加。神隠しは贈り物から黄昏まで段階配色。大包平と陸奥守吉行の約束・境・再度の誘いを改稿。",
  "人物別の真名・神隠しを試遊。霊力供給で桜（S）→月下美人（SS）、最大霊力135、通常枠26、鍛刀0.3秒と実績「一夜に咲く花」を確認。特殊入手5振りの配属申請、ヒント、専用実績6件、継承時の通常枠扱いも確認。"
 ],
 [
  "第209版",
  "霊力供給・試遊",
  "夜の背景に暖色の灯りを追加。",
  "真名・神隠しの入口と霊力供給の夜の背景を確認。"
 ],
 [
  "第208版",
  "本丸の居場所・贈り物",
  "広間・縁側・厨に見かけた刀を表示。贈り物の反応を追加し、刀帳・鍛刀所・状態画面を整理。",
  "各場所の表示と贈り物決定後の台詞を確認。"
 ],
 [
  "第207版",
  "交流の動機・資源消費",
  "刀帳に「今の気持ち」を追加。贈り物とご馳走を用意する行動を追加。",
  "本丸で過ごす画面から交流と消費の流れを確認。"
 ],
 [
  "第206版",
  "内番・誘い・一覧",
  "馬当番と畑仕事を分離。交流間隔に応じて誘いを調整。刀派なしを統合し、実績を複数列で表示。遊び方に図を追加。",
  "内番の台詞、長谷部と巴形の分類、実績一覧と遊び方を確認。"
 ],
 [
  "第205版",
  "音楽と効果音",
  "初回の音声選択と設定の音量調整を追加。",
  "日常・忠臣の曲と運命の札の斬撃音を確認。"
 ],
 [
  "第204版",
  "誘い・節目・回想",
  "近侍や交流の多い刀からの誘い、長期近侍の節目と終幕の思い出を追加。",
  "誘いを受ける場合と断る場合、人生記録の回想を確認。"
 ],
 [
  "第203版",
  "縁・近侍・特別鍛刀",
  "縁の候補を同列に整理。近侍と特別鍛刀の選択にアイコンを追加。霊力供給の会話を改稿。",
  "候補の顔と名前の対応、夜と朝の会話を確認。"
 ],
 [
  "第202版",
  "謀反・霊力供給",
  "謀反に至る訴えと本丸の異変にカットインを追加。霊力供給の受諾と辞退を別の結びに変更。",
  "訴えの前の演出と、霊力供給の両分岐で翌朝の描写の違いを確認。"
 ],
 [
  "第201版",
  "監査・霊力供給",
  "監査の書状と直後のモーダルを同系色に統一。夜の会話を改稿。",
  "監査の通知から本文まで配色と文字の視認性を確認。"
 ],
 [
  "第200版",
  "夜明け・政府通達",
  "霊力供給の朝に配色を切替。書状と立入監査の演出を分離。就任前の選択肢と効果表示を整理。",
  "夜から朝への切替、通達と来訪の違い、縁選択でグループ名が出ないことを確認。"
 ],
 [
  "第199版",
  "11振り追加・編成・実績",
  "総数35振り。就任前の題材に粟田口・江・土方歳三・豊臣秀吉を追加。継承・襲撃・監査の実績、刀派別記録、複数話者の色分けを追加。",
  "就任前の候補と刀派別の人数、調査方針から編成への順序、二振りの吹き出しを確認。"
 ],
 [
  "第198版",
  "自由研究",
  "就任前の題材に堀川・兼定の縁を追加。",
  "自由研究で選べる題材を確認。"
 ],
 [
  "第197版",
  "誕生・継承・監査",
  "誕生時の出自と地域、継承時の出迎え、監査の通達と人生記録のレイアウトを調整。",
  "誕生時の霊力非表示と、就任後の花名・ランク表示を確認。"
 ],
 [
  "第196版",
  "帰還・人生の節目",
  "帰還と人生の節目に使う会話を改稿。",
  "出撃前の台詞が帰還時に混じらないか確認。"
 ],
 [
  "第195版",
  "調査方針",
  "方針ごとに札の出現傾向を変更。",
  "方針を変えて複数回出陣し、戦闘と他の札の出方を比較。"
 ],
 [
  "第194版",
  "部隊の選択順",
  "選択した順番で隊長を決定。",
  "一覧の下の刀を最初に選び、番号1と出撃・帰還時の話者を確認。"
 ]
];
 const recent=[
 ['前回の差分 ／ 交流と個別会話','大包平・宗三左文字・今剣・実休光忠・へし切長谷部の雑談、内番、出陣と遠征、引退の言葉を調整。巴形と長谷部の「近侍は一振り」など二振りの交流6件、冬の「炬燵の鳥」、夏と秋の日誌2件。','近侍争いの3分岐で近侍設定は不変。「名を呼ぶだけ」の最初の選択後は3回まで追加で呼べる。加算は一会話分。今剣と岩融は保留。'],
 ['公開時 ／ 進行・特殊入手・統計','AndroidのJSON出力にコピーによる引き継ぎを用意。各テンポのAUTO操作を修正。特殊入手の辞退後、5年経過し条件を満たせば一度だけ再案内。集計通信を調整。','再案内を辞退しても三度目はない。終幕と試遊の実績に全体の解除率が出ることを確認。肥前忠広ほか神隠しの改稿は裏履歴のみ。']
 ];
 const note=([title,change,test])=>'<section><h4>'+h(title)+'</h4><p>'+h(change)+'</p><p><strong>確認箇所</strong>　'+h(test)+'</p></section>';
 show('開発用更新履歴',btn('一覧へ','devSection','home')+'<div class="build105">'+entries.map(([v,title,change,test],i)=>'<details'+(i?'':' open')+'><summary>'+h(v)+'　'+h(title)+'</summary>'+note([i?'変更内容':'今回の差分',change,test])+(i?'':recent.map(note).join(''))+'</details>').join('')+'</div>','debug')
}
const voices189={"kashuu_kiyomitsu": ["ほら、出口はこっち。俺のことはいいから、早く！", "主を無事に帰すまでが俺の仕事でしょ。任せて。", "……やだな。最後くらい、ちゃんと可愛い顔で送り出したかったのに。"], "kasen_kanesada": ["道は僕が開こう。振り返ってはいけないよ。", "君を守り通してこそ、僕は君の刀だ。さあ、お行き。", "君と見た桜が、今になって目に浮かぶよ。……さあ、行ってくれ。"], "mutsunokami_yoshiyuki": ["こっちはわしらに任せちょけ！　はよう！", "おんしの明日を守るがが、わしの最後の大仕事ぜよ！", "おんしと見たいもんが、まだようけあったがのう。"], "yamanbagiri_kunihiro": ["俺が道を開く。走れ！", "俺を信じてくれ。あんたをここで死なせはしない。", "……あんたが俺の名を呼ぶ声、もう一度聞かせてくれ。"], "hachisuka_kotetsu": ["退路は確保した。今のうちに行くんだ！", "君の護衛を引き受けたんだ。最後まで全うさせてくれ。", "すまない。今、君の手を取ったら、放せそうにない。"], "imanotsurugi": ["あるじさま、いまのうちに、はしってください！", "だいじょうぶです。あるじさまのうしろは、ぼくがまもります！"], "jikkyuu_mitsutada": ["こっちだよ。足元に気をつけて。", "僕が引き受けよう。君の行く先に、火の手は届かせない。", "君のことは、何度焼けても思い出せる気がするよ。"], "hizen_tadahiro": ["ぼさっとすんな。こっから先はおれがやる。", "あんたを逃がす時間くらい、おれが稼いでやる。", "……行けよ。引き止めたくなるだろうが。"], "sasanuki": ["おっと、そっちは行き止まり。こっちから抜けて。", "背中はオレに預けて。あんたはそのまま、まっすぐね。", "あーあ。こんな時こそ、気の利いたこと言いたいのにね。"], "heshikiri_hasebe": ["主、今です。どうかお急ぎを！", "主の御無事こそ、俺の望みです。ここはお任せください。", "……主。どうか、生きてください。俺からの、たった一つの願いです。"], "tsurumaru_kuninaga": ["さあ、今だ！　ここは俺が引き受けよう。", "きみを無事に送り届ける。こいつは譲れないんでね。", "参ったな。きみを笑わせるつもりが、俺の方が泣きそうだ。"], "ookurikara": ["行け。ここは俺が斬る。", "あんたの背中は俺が守る。前だけ見てろ。", "……あんたの顔を、もう少し見ていたかった。"], "tomoegata_naginata": ["主、道が開いた。今のうちだ。", "主を守るために俺がいる。案ずることはない。", "主と過ごした日々が、俺の物語になった。……感謝する。"], "ookanehira": ["俺が立つ限り、ここは通さん！　行け！", "お前の守りはこの大包平が引き受けた。何をためらう！", "……俺にも、惜しいと思う時間があったのだな。お前と過ごす時間だ。"], "souza_samonji": ["こちらへ。まだ間に合います。", "あなたを逃がすために、この刃を使いましょう。", "……どうか、あなたは自由に生きてくださいね。"], "shokudaikiri_mitsutada": ["こっちだよ。僕の合図で走って！", "君を無事に送り出すまで、格好つけさせてくれよ。", "ごめんね。明日の朝ごはん、約束してたのにね。"], "uguisumaru": ["こっちは俺に任せて、先に行け。", "お前の命だ。大事にしてくれ。俺もそのためにここにいる。", "……もう一服くらい、お前と茶を飲みたかったな。"], "mikazuki_munechika": ["さあ、道が開けたぞ。行っておいで。", "案ずるな。主を送り出すまで、この三日月が守ろう。", "おぬしと過ごすうち、時が短いと思うようになってな。"], "goke_kanemitsu": ["主、こっち！　走れる？", "主の背中は僕に任せて。ちゃんと守るから！", "……困ったな。君を送り出すの、こんなに難しいんだね。"], "himetsuru_ichimonji": ["主、こっち。早く行きな。", "主のことは、おれがちゃんと逃がすから。", "……ねえ、主。ちょっとだけ、顔見せて。"], "ichimonji_norimune": ["ほれ、今のうちにお行き。", "お前さんを送り出すくらい、俺に任せてくれんかね。", "はは、いかんなあ。今になって別れが惜しくなるとは。"], "nansen_ichimonji": ["走れ、主！　こっちは任せろ、にゃ！", "あんたの背中にゃ、指一本触れさせねえよ。", "……もうちょい、あんたのそばにいたかった、にゃ。"], "yamanbagiri_chougi": ["道は開けたよ。さあ、急いで。", "君が俺に任せたんだ。期待には応えてみせるよ。", "……そんな顔をされたら、俺だって離れがたくなるだろう？"], "yamatonokami_yasusada": ["主、今だよ！　早く！", "僕に任せて。主のところまでは行かせないよ。", "ねえ、僕のこと、たまには思い出してね。"]};
for(const [id,t] of Object.entries(Add199)){voices189[id]=t.defend;notice193[id]=t.v[2]}
function hp189(x){
 const n=100-x.fatigue,k=n<=25?3:n<=40?2:n<=60?1:0;
 return '<span class="hp189 hp'+k+'">体力 '+n+' ／ '+['良好','軽疲労','要休養','要手入れ'][k]+(k===3?'・出撃不可'+(x.redAt!=null?'（'+(s.month-x.redAt)+'か月）':''):'')+'</span>'
}
function repairButton189(id=''){
 return s.phase==='honmaru'&&(!s.pending||['day','low189'].includes(s.pending.type))&&Game.active(s).some(x=>x.fatigue>0&&(!id||x.id===id))?btn('手入れ','mend189',id,'choice'):''
}
function repair189(id){
 running=false;clearInterval(timer);
 const free=s.resources<15||s.spirit<3,lim=free?1:Math.min(3,Math.floor(s.resources/15),Math.floor(s.spirit/3));
 const a=Game.active(s).filter(x=>x.fatigue>0).sort((x,y)=>y.fatigue-x.fatigue);
 const info=free?'資源または霊力が不足しています。応急手入れで1振りの体力を35回復できます。資源と霊力の消費はありません。':'1振りにつき資源15・霊力3を使い、体力＋60、信頼＋3。';
 show('手入れ','<p>'+info+'</p><p>所要1か月 ／ 健康−1・結束＋2<br>資源 '+s.resources+' ／ 霊力 '+s.spirit+' ・ 最大'+lim+'振り</p><div class="stack">'+a.map(x=>'<label class="check"><input class="pick189" type="checkbox" value="'+h(x.id)+'" '+(id===x.id?'checked':'')+'>'+portrait(x.id)+'<span>'+h(Game.get(x.id).name)+'<br>'+hp189(x)+'</span></label>').join('')+'</div><div class="row">'+btn(free?'応急手入れをする':'手入れをする','do189','','primary')+btn('戻る','cancel189')+'</div>',s.pending?'pending':'free',true);
 const boxes=[...body.querySelectorAll('.pick189')];function update(){const n=boxes.filter(x=>x.checked).length;for(const x of boxes)x.disabled=n>=lim&&!x.checked;body.querySelector('[data-act="do189"]').disabled=!n}boxes.forEach(x=>x.onchange=update);update()
}
function defend189(p,confirm=false){
 running=false;clearInterval(timer);
 const id=s.near||p.who,x=Game.active(s).find(x=>x.id===id);
 let words='';
 if(x){const v=voices189[id],r=x.relationship;
 const i=Game.veilBook(s,id)?2:r?.route==='loyal'&&r.progress>=6?1:0;words=person(id,v[i]||v[0])}
 const html=confirm?words+'<p>政府の転送先へ逃げられるのは審神者だけです。退避すると本丸は壊滅し、所属する全'+Game.active(s).length+'振りが破壊されます。審神者は現世で余生を過ごします。</p>'+btn('退避を決める','flee189','','choice')+btn('戻る','back189','','choice'):'<p>警鐘が鳴り渡った。門の向こうで結界が砕け、時間遡行軍の姿があらわになる。通信機から切迫した声が響いた。</p>'+official('本丸への侵入を確認。緊急転送の用意ができました。こちらに退避できるのは審神者お一人です。ご判断を！')+btn('皆と共に戦う','crisis','','choice')+btn('政府へ退避する','ask189','','choice');
 show(confirm?'最後の決断':'本丸襲撃警報',html,'pending',true)
}
function date189(m){return Math.floor(m/12)+'歳・'+(m%12+1)+'月'}
function diary189(v){return v.entries.slice().reverse().map(t=>'<article><small>'+date189(t.month)+'</small><p>'+h(t.text)+'</p></article>').join('')}
function record189(t){
 const e=t.ending,v=e.exile;
 return '<span class="eyebrow">人生の記録　／　'+h(t.name)+'</span><h2>帰らぬ本丸</h2><p>'+h(e.text)+'</p><p>享年 '+Math.floor(t.month/12)+'歳　／　在任 '+Math.floor((v.start-t.appointed)/12)+'年<br>最後の近侍　'+h(Game.get(v.who)?.name||'なし')+'</p><details><summary>時の政府　被害報告書　｜　残存 0振り</summary><p>'+v.order.map(id=>h(Game.get(id).name)).join('、')+'</p></details><h3>現世の日誌</h3>'+diary189(v)
}
let exileClock189;
function play189(){
 running=false;clearInterval(timer);clearTimeout(exileClock189);
 const t=s,v=t.exile,speed=[1,2,4,8].includes(v.speed)?v.speed:1,delay=v.step===0?1600+150*v.order.length: v.step===1?2450:2100;
 app.innerHTML='<section class="card stack exile189" aria-live="polite">'+(!v.step&&(v.r||v.audit)?'<h2>現世へ</h2><p>本丸の門が閉じた。</p>':!v.step?'<h2>転送中</h2><p>本丸との通信が途絶えた。</p><div class="faces189">'+v.order.map((id,i)=>'<span style="animation-delay:'+150*i/speed+'ms">'+portrait(id)+'</span>').join('')+'</div>':'<span class="eyebrow">'+h(t.name)+'　／　'+date189(t.month)+'</span><h2>'+(v.step===1&&!v.r&&!v.audit?'時の政府　被害報告書':'現世の日誌')+'</h2>'+(v.step===1&&!v.r&&!v.audit?'<strong>本丸壊滅　／　残存 0振り</strong>':'')+diary189(v))+'<div class="speed193" aria-label="現世の日誌の速度">'+[1,2,4,8].map(n=>btn('×'+n,'exSpeed193',n,n===speed?'primary':'')).join('')+'</div></section>';
 const area=app.querySelector('.exile189');area.prepend(area.querySelector('.speed193'));window.scrollTo(0,0);
 exileClock189=setTimeout(()=>{if(s===t&&!titleScreen&&!t.ending&&t.phase==='exile'&&Game.exile189(t))sync()},delay/speed)
}
function render(){document.body.classList.toggle('scenic207',!!s&&!titleScreen&&!s.ending&&s.view207===Math.floor((s.month+2)/3));Sound205.queue();if(!sandboxMode&&titleScreen)Save.updateReadingAchievements?.();document.body.classList.toggle('playing',!!s&&!titleScreen&&!s.ending);document.body.classList.toggle('title-screen',!s||titleScreen);document.body.dataset.season=s?Game.season(s):0;if(!s||titleScreen){renderTitle();return}
 if(s.ending){renderEnding();return}if(s.phase==='exile'){play189();return}
 let changed=logLife!==s||lastLogCount!==s.logs.length;let old=$('logs');let prevScroll=window.scrollY;logLife=s;lastLogCount=s.logs.length;let roster=Game.active(s),status=s.appointed==null?(s.province||''):Game.flower(s);if(!['home','swords','forge','status'].includes(tab))tab='home';
 app.innerHTML=`<div class="layout v3layout"><div class="maincol"><div class="gamebar"><div class="datebar"><div class="date-main"><div class="home-name">${s.appointed===null?'現代での暮らし':h(s.name)+'本丸'+(s.province?' · '+h(s.province):'')}</div><strong>${h(timeLabel())}${s.appointed===null?'':' · '+Game.age(s)+'歳'}</strong></div><div class="date-right"><strong>${h(status)}</strong><small>${s.appointed===null?'':`Lv.${Game.level(s)} · `} ${s.pending?'選択待ち':running?'進行中':'停止中'}</small></div>${btn('⚙','openSettings','','ghost settings-mini')}</div><div class="quickstats">${s.appointed!==null?`<span>資源 <b>${s.resources}</b></span><span>霊力 <b>${Math.round(s.spirit)}/${Game.maxSpirit(s)}</b></span><span>健康 <b>${s.health}</b></span>${s.tickets>0?`<span>札 <b>${s.tickets}</b></span>`:''}`:`<span>出自 ${h(ORIGINS.find(o=>o.id===s.origin)?.name)}</span>`}</div><div class="playbar"><div class="controls">${btn(running?'Ⅱ 停止':'▶ 再生','play','','primary')}${[1,2,4,8].map(x=>btn(x+'×','speed',x,s.settings.speed===x?'selected':'')).join('')}${btn('次へ','next','', '',!!s.pending)}</div><label class="check auto" style="min-height:40px;flex-shrink:0;cursor:pointer;touch-action:manipulation"><input type="checkbox" id="autoCheck" ${s.settings.auto?'checked':''} >AUTO</label><small class="tempo-mode">${h(Tempo.modes[Tempo.mode(s)])}</small></div>${sandboxMode?`<div class="sandboxbar">テスト中 · 保存されません ${devReturnProfile?btn('刀別資料へ','devProfile',devProfileId):btn('裏コマンドへ','devMenu')}${btn('本編へ戻る','devExit')}</div>`:''}${s.pending?`<div class="pendingbar"><span>選択待ち · 時間停止中</span>${btn('イベントを再開','reopen','','primary')}</div>`:''}</div><section id="tabContent">${tabContent()}</section><nav class="tabs bottom-tabs" aria-label="画面切り替え">${(s.appointed!==null?[['home','本丸'],['swords','刀帳'],['forge','鍛刀'],['status','状態']]:[['home','人生'],['swords','刀帳'],['status','状態']]).map(([t,n])=>navButton(t,n)).join('')}</nav></div></div>`;
 if(tab==='home'&&changed){window.scrollTo(0,0);requestAnimationFrame(()=>{if(tab==='home')window.scrollTo(0,0)})}else window.scrollTo(0,prevScroll);

}
function groupBondContent(){
 const groups=Object.keys(s.groupBonds||{}).filter(id=>s.groupBonds[id]>0&&HISTORY_BOND_GROUPS[id]);
 const groupRecords=groups.map(id=>{const records=(s.groupBondHistory||[]).filter(r=>r.group===id);return `<p><strong>${h(HISTORY_BOND_GROUPS[id].name)}</strong>${records.map(r=>`<br><small>${h(r.memory)}</small>`).join('')}</p>`;}).join('');
 return groupRecords||'<p>グループとの縁はまだありません。</p>';
}
function statusGauge(label,value,max){const v=Math.max(0,Math.min(Number(value)||0,max));return `<div class="status-gauge"><div class="row between"><strong>${h(label)}</strong><small>${h(Math.round(value))} / ${h(max)}</small></div><progress aria-label="${h(label)}" value="${v}" max="${max}"></progress></div>`;}
function statusContent(){const xp=Math.max(0,s.experience||0),per=CFG.levelXP,within=xp%per,lv=Game.level(s);return `<div class="stack status-content">${s.ward207>s.month?'<p>結界補強中　残り'+(s.ward207-s.month)+'か月 ／ 結界突破率半減</p>':''}${s.appointed===null?'':'<details><summary>本丸の運営・不信と手入れ（要手入れ '+Game.active(s).filter(x=>x.fatigue>=75).length+'振り）</summary>'+progress190(s)+'<p>政府監査　悪化 '+(s.audit191||0)+'か月 ／ '+(Game.risks191(s).join('、')||'問題なし')+'</p>'+Game.risks191(s).map(risk195).join('')+'<p>就任3年・所属5振りから、不信が3振り以上かつ45％超、結束30以下が12か月続くと謀反。6・9か月目の進言を受け入れると数え直します。資源30未満・結束20以下がそれぞれ3か月続くと毎月全員の信頼−1ずつ。平穏では発生しません。</p><p>体力は毎月2回復。60以下は黄、40以下は橙、25以下は赤。赤では出撃と自然回復が止まります。休憩で全員＋8。赤のまま3か月で毎月信頼−4。人数や不信による結束低下は月最大6。</p><p>毎月、資源30未満で安定度−1。結束20以下で安定度−1、80以上で＋1。資源の維持費は最大24。霊力35％以下で健康と安定度が低下します。</p><p>襲撃リスク '+Game.risk189(s)+' / 5　今月の異変抽選率 '+(100*Game.raidAttemptChance(s)).toFixed(1)+'％</p>'+repairButton189()+'</details>'}<div class="status-level">${s.appointed==null?'':'<strong>霊力の格：'+h(Game.flower(s))+'</strong>'}${s.appointed===null?'':`<h3>審神者 Lv.${lv}</h3>${statusGauge('経験値（次のレベルまで）',within,per)}<small>Lv.${lv+1} まであと ${per-within} EXP（累計 ${xp} EXP）</small>`}</div>${statusGauge('健康',s.health,100)}${s.appointed!=null?statusGauge('霊力残量',s.spirit,Game.maxSpirit(s)):''}${statusGauge('結束',s.unity,100)}${statusGauge('安定度',s.stability,100)}<div class="row between"><strong>資源</strong><span>${h(s.resources)}</span></div>${s.tickets?`<p>特別鍛刀札：${s.tickets}枚</p>`:''}<details><summary>基本情報・維持費</summary><p>出自：${h(ORIGINS.find(o=>o.id===s.origin)?.name)}<br>${s.province&&s.appointed!==null?`配属先：${h(s.province)}本丸<br>`:''}得意：${h(s.trait)}（${h(CFG.traitDescriptions[s.trait]||'就任時に設定されます')}）<br>次の進行幅：${Game.stepSize(s)}か月${s.appointed!==null?`<br>結界維持（月）：${Game.wardCost(s)}`:''}</p></details><details><summary>就任前の縁</summary>${groupBondContent()}</details></div>`;}
function rosterCount(){return Game.active(s).length}
function fatigueClass(x){return x.fatigue>=75||["休養中","療養中"].includes(x.status)?"fatigue-red":x.fatigue>=60?"fatigue-orange":x.fatigue>=40?"fatigue-yellow":""}
let diaryFilter='すべて';
function diaryBody(entry){
 if(entry.parts[0]?.supplyTitle)return '<section class="night-scene night-record">'+entry.parts.map((m,i)=>i===0?'<header>◆ '+h(m.text)+'</header>':m.kind==='choice'?'<div class="night-choice">◆ '+h(m.text.replace(/^審神者：/,''))+'</div>':m.supplyProse?supplyText(m.text):'<div class="night-effect">'+h(m.text)+'</div>').join('')+'</section>';
 if(entry.parts.some(m=>m.journeyStart)&&entry.parts.some(m=>m.journeySection)){
   const a=entry.parts,head=a.find(r=>/^(軽めの遠征|通常出陣|重要出陣)：/.test(r.text)&&r.actors==null)||a.find(r=>/^(軽めの遠征|通常出陣|重要出陣)：/.test(r.text))||a[0];
   const i=a.findLastIndex(r=>r.journeyCare);
   const stats=a.findLastIndex(r=>r.text.startsWith('任務結果：'));
   return '<strong>'+h(a.find(r=>r.journeyHeading)?.journeyHeading||head.text)+'</strong>'+sectionList(a.filter(r=>r.journeySection).map(r=>({section:r.journeySection,text:r.text})))+
    a.filter((r,j)=>j===stats||j===i||(i>=0&&j>i&&r.id&&r.kind==='dialogue')||r.kind==='notice').map(r=>r.id?person(r.id,r.text):r.kind==='choice'?player194(r.text):'<p>'+h(r.text)+'</p>').join('');
 }
 return entry.parts.map(m=>m.id?person(m.id,m.text):`<div class="system ${h(m.kind)}">${h(m.text)}</div>`).join('');
}
function diaryCategory(m){if(m.supplyProse)return '交流';if(m.kind==='dailyLog'||m.kind==='nearLog')return '日常';if(/出陣|遠征|帰還|調査|絵札|部隊/.test(m.text))return '出陣';if(/資源|設備|結界|運営|当番表|活動報告/.test(m.text))return '運営';if(m.kind==='important'||m.kind==='notice')return '重要';if(m.id||m.kind==='dialogue'||m.kind==='choice')return '交流';return '日常';}
function bySchool203(cs,records=false){
 const schools=new Map();
 for(const c of cs){
  const k=records&&c.id==='heshikiri_hasebe'?'刀派なし':c.school&&!['なし','—','-','－','無'].includes(c.school)?c.school:records?'刀派なし':'刀派なし・'+c.type;
  if(!schools.has(k))schools.set(k,[]);
  schools.get(k).push(c)
 }
 return schools
}
function faceChoice203(c,act,disabled=false){
 const near=act!=='special'&&s.near===c.id;
 return '<button type="button" class="choice face203" data-act="'+act+'" data-arg="'+h(c.id)+'" '+(disabled?'disabled':'')+'>'+portrait(c.id,'pick203').replace('alt="'+h(c.name)+'"','alt=""')+'<span>'+h(c.name)+(near?'<em>現在の近侍</em>':'')+'</span></button>'
}
function attendant203(act){
 return '<div class="picks203">'+Game.active(s).map(x=>faceChoice203(Game.get(x.id),act,x.id===s.near)).join('')+'</div>'
}
function forgeList203(cs,blocked=false){
 return [...bySchool203(cs)].map(([label,group])=>'<details open class="forge203"><summary>'+h(label)+'　'+group.length+'振り</summary><div class="picks203">'+group.map(c=>faceChoice203(c,'special',blocked)).join('')+'</div></details>').join('')||'<p>現在、迎えられる刀剣男士はいません。</p>'
}
function tabContent(){if(tab==='swords'&&s.appointed===null)return `<section class="card stack"><h2>刀帳</h2><p>就任後、顕現した刀剣男士がここに記録されます。</p></section>`;if(tab==='status')return `<section class="card stack status208"><h2>審神者・本丸の状態</h2>${statusContent()}${s.appointed!==null?`<details><summary>運営・設備の詳細</summary>${btn('運営方針・設備修繕','manage','','wide',!!s.pending)}${btn('任意の節目で終了','end','','wide',!!s.pending)}</details>`:''}<details><summary>保存・過去の人生</summary><div class="stack">${btn('セーブ・バックアップ','save','','wide')}${btn('過去の人生記録','archive','','wide')}</div></details></section>`;if(tab==='swords'&&s.appointed!==null){return `<div class="card">${interactionGoal()}<h2>刀帳 <small>所属 ${rosterCount()}振り・通常枠 ${Game.normalCount(s)}/${Game.capacity(s)}</small></h2>${s.swords.map(x=>`<div class="row listitem ${fatigueClass(x)}">${portrait(x.id)}<div class="grow"><h3>${h(Game.get(x.id).name)}</h3><small>${h(x.status)}・${hp189(x)}・${h(x.role)}・在籍${Math.floor((s.month-x.joined)/12)}年</small><br><span class="tag">${tag(x)}</span>${s.settings.stats?` <small>好感 ${x.affection} / 信頼 ${x.trust}</small>`:''}</div>${btn('詳細・会話','sword',x.id)}</div>`).join('')}</div>`}
 if(tab==='forge'&&s.appointed!==null)return forge208();
 const entries=Game.diaryEntries(s),latest=entries.at(-1),rows=entries.reverse().filter(entry=>diaryFilter==='すべて'||entry.parts.some(m=>diaryCategory(m)===diaryFilter)),offer=s.offers[0],mission=offer&&MISSIONS.find(m=>m.id===offer.id);
 return `${latest?`<section class="latest-card"><div class="latest-label">最新の出来事 <span>${h(latest.stamp)}</span></div>${diaryBody({parts:latest.parts.slice(0,1)})}</section>`:''}${mission?`<section class="investigation-card"><div class="row between"><strong>時の政府 · ${h(mission.name)}</strong><small>札${mission.reward}枚</small></div><p>保留中の調査を開始できます。</p>${btn('特命調査を開始','mission',mission.id,'primary wide',!!s.pending||!Game.available(s).length)}</section>`:''}<section class="card logpanel"><div class="logtitle row between"><h3>${s.appointed===null?'人生の記録':'本丸日誌'} · 新しい順</h3><small>全${entries.length}件</small></div><div class="diary-filters">${['すべて','重要','交流','日常','運営','出陣'].map(f=>btn(f,'diaryFilter',f,diaryFilter===f?'selected':'')).join('')}</div><div class="logtools">${btn('最新へ','logLast')}${btn('最初の記録','logFirst')}</div><div id="logs" class="logs">${rows.map((m,i)=>`<article class="entry ${i===0?'new-entry':''}">${i===0||rows[i-1].stamp!==m.stamp?`<div class="time">${h(m.stamp)}</div>`:''}${diaryBody(m)}</article>`).join('')}</div></section>`;

}
function arrivalChoices(p,q,next,who){
 if(p.answer==null)return q.pairs.map(([label],i)=>btn(label,'resolve',i,'choice wide')).join('');
 const [choice,reply]=q.pairs[p.answer];
 return '<section class="arrival-answer" data-follow><strong>◆ '+h(choice)+'</strong>'+(who?person(who,reply):mask193(s.scout,Game.get(s.scout).scoutAlias,reply))+'</section>'+next;
}
function offerPage(p){
 const q=Game.scoutMeeting(s),c=Game.get(s.scout),inherit=Game.inheritanceOffer(s);
 if(q)return '<p>'+h(q.intro)+'</p>'+mask193(s.scout,c.scoutAlias,c.dialogue.scout[0])+arrivalChoices(p,q,btn('後日、時の政府からの案内を読む','resolve',3,'primary wide'));
 const intro=s.offerDeferred?'時の政府から、改めて就任の案内が届いた。':inherit?'審神者を務めてきた親族が引退することになり、後任にと声が掛かった。':c?'あの出会いから数日後、時の政府から連絡があった。あの日出会ったのは、現代に遠征していた刀剣男士だという。':'時の政府から、適性検査の結果が届いた。';
 const prompt=inherit?'前任の審神者に仕えていた一振りが、引き続きあなたを補佐することを望んでいます。この本丸を引き継いでいただけますか？':'あなたには審神者の素質があります。本丸を預かり、刀剣男士を率いる任に就いていただけますか？';
 return '<p>'+intro+'</p><p>歴史を変えようとする者たちから、刀剣に宿る付喪神とともに歴史を守る。それが審神者の役目だと説明を受けた。</p>'+official(prompt)+(Game.age(s)<18?'<p class="muted">家族・保護者と政府の支援のもと、学びと暮らしを大切にしながら本丸に関わる道が提案された。</p>':'')+''+(inherit?'<p class="hint">継承した一振りが初期刀と近侍を務めます。新しい本丸では初期刀を選べます。</p>'+btn('本丸を引き継ぐ','resolve',0,'primary wide')+btn('新たな本丸への就任を希望する','resolve',2,'choice wide'):btn('審神者として就任する','resolve',0,'primary wide'))+btn('今は見送る（後日再検討）','resolve',1,'choice wide',Game.age(s)>=CFG.appointmentMax);
}
function heirPage(p){
 const id=p.who,q=ARRIVALS.heirs[id];
 if(!p.opened)return '<button type="button" class="heir-intro gate194" data-act="resolve" data-arg="3"><span aria-hidden="true" class="heir-petals"><i></i><i></i><i></i><i></i></span><small>新たな主を待つ、一振りの刀がいた。</small>'+portrait(id,'heir-face')+'<strong>'+h(Game.get(id).name)+'</strong><small>門をくぐる　›</small></button>';
 return '<p>'+h(q.intro)+'</p>'+({
 tsurumaru_kuninaga:'<p>白い袖から紙吹雪を払いながら、彼は鶴丸国永と名乗った。</p>',
 tomoegata_naginata:'<p>二人が名乗りを交わすと、巴形は真新しい帳面の一頁目に「主の一日」と書きつけた。</p>',
 souza_samonji:'<p>向かい合って挨拶を交わした。宗三左文字と名乗った彼は、少し困ったように微笑んだ。</p>',
 goke_kanemitsu:'<p>後家兼光と名乗った彼は、少し身を乗り出し、ごっちんと呼んでほしいと付け加えた。</p>',
 yamatonokami_yasusada:'<p>大和守安定と名乗り、審神者の挨拶を聞いた彼は、並べた二足を順に指さした。</p>'
 }[id]||'')+person(id,q.line)+arrivalChoices(p,q,'<p class="hint">'+h(Game.get(id).name)+'が初期刀として近侍を務めます。</p>'+btn('初鍛刀へ','resolve',4,'primary wide'),id);
}
function arrivalShelf(key){
 const inherit=key==='inherit';
 return '<p>人物を選ぶと、原稿と各選択肢の続きを確認できます。試遊は本編に保存されません。</p>'+(inherit?btn('継承の申し出から試す','devRun','offerHeir','wide'):'')+Object.entries(inherit?ARRIVALS.heirs:ARRIVALS.scouts).map(([id,q])=>{
 const c=Game.get(id);
 return devDetails(c.name+(inherit?'':'　'+q.title),'<p>'+h(q.intro)+'</p><b>'+h(inherit?c.name:c.scoutAlias)+'</b><p>'+h(inherit?q.line:c.dialogue.scout[0])+'</p>'+q.pairs.map(([a,b])=>'<p>◆ '+h(a)+'<br>「'+h(b)+'」</p>').join('')+(inherit?'<h4>初鍛刀</h4><p>'+h(q.first)+'</p><h4>就任一周年</h4><p>'+h(q.year)+'</p>':'')+btn('この場面を試す','devRun',(inherit?'heir:':'meet:')+id,'wide'));
 }).join('');
}
function trialArrival(key){
 const [kind,id]=key.split(':'),t=Game.create('試験本丸',{},123,{peaceful:true});
 t.month=240;t.rankKnown=true;t.appointmentAt=t.month;t.pending={type:'scout'};t.scout=null;
 if(kind==='meet'){t.origin='ordinary';t.route='現代遠征中の刀剣男士からの紹介';t.scout=id}
 else{t.origin='relative';t.route='本丸の継承';if(kind==='heir'){if(twin12[id])t.groupBondHistory=[{event:'history4',group:'heian'}];Game.resolve(t,0);t.heirId=id;Game.nameSaniwa(t,'試験本丸')}}
 return t;
}
function scoutArt(){return `<div class="scout-art anonymous-scout pictogram"><svg viewBox="0 0 240 200" role="img" aria-label="人物のピクトグラム"><circle cx="120" cy="51" r="34" fill="#292625"/><path d="M48 184v-20c0-40 30-67 72-67s72 27 72 67v20z" fill="#292625"/></svg></div>`}
function interactionGoal(){let x=Game.active(s).find(x=>x.id===s.interactionFocus);if(!x)return `<section class="bond-goal"><strong>交流を深めたい刀</strong><p>刀帳から交流を優先する刀を選べます。他の刀との交流も可能です。</p></section>`;return `<section class="bond-goal"><div class="row">${portrait(x.id)}<div class="grow"><strong>${h(Game.get(x.id).name)}</strong><small>交流優先・${h(stage192(s,x)||Game.relationName(x,s)||'共通の交流')}</small></div></div>${btn('詳細を開く','sword',x.id,'wide')}</section>`;}

function forgeScene(p){let first=p.type==='first';return `${first?person(s.initial,s.heirId===s.initial?ARRIVALS.heirs[s.initial].first:Game.get(s.initial).dialogue.first[0]):''}<p>${first?'初期刀と一緒に、最初の顕現を行います。途中で離しても失敗しません。':p.kind==='special'?`札${CFG.ticketCost}枚を使い、${h(Game.get(p.id)?.name)}を迎えます。途中で離しても札は消費しません。`:`資源${CFG.normalCost}を使う鍛刀です。途中で離すと失敗し、資源${Math.ceil(CFG.normalCost/2)}と霊力${CFG.spiritCosts.forgeFailure}を消費します。`}</p><p class="hint">顕現時の霊力消費：${CFG.spiritCosts.forge}（現在 ${s.spirit}/${Game.maxSpirit(s)}）</p><div class="forge-stage" id="forgeStage"><div id="petals" aria-hidden="true"></div><button id="holdForge" class="hold-forge" type="button" aria-label="長押しで霊力を込める">${'<img class="portrait forge-icon" alt="鍛刀する刀" src="'+bladeArt+'" decoding="sync" width="124" height="124">' }<span>長押しで霊力を込める（${Game.holdMs(s)/1000}秒）</span></button><div class="hold-track"><div id="holdFill"></div></div><p id="holdText" class="muted">${first?'最初の鍛刀は安心して試せます。':'最後まで押し続けてください。'}</p></div>`}
function cancelHold(){if(!hold)return;clearTimeout(hold.timeout);cancelAnimationFrame(hold.raf);hold=null;let f=$('holdFill');if(f)f.style.width='0%'}
function forgeRelease(){if(!hold||animating)return;cancelHold();if(s.pending?.type==='first'){let t=$('holdText');if(t)t.textContent='もう一度、ゆっくり霊力を込めてみよう。';return}let start=s.logs.length;if(Game.failForge(s)){Game.result(s,'鍛刀結果',start);resolved()}}
async function readyPortrait(id){
 const file=Game.get(id)?.icon||'tbc_sord.png';
 for(let i=0;i<2;i++){
 const img=i?new Image():imageCache.get(file)||new Image();
 if(!img.src)img.src=iconURL(file)+(i?'&retry=1':'');
 if(img.complete&&img.naturalWidth)return;
 try{
 await Promise.race([img.decode(),new Promise((_,reject)=>setTimeout(reject,1600))]);
 if(img.naturalWidth){imageCache.set(file,img);return}
 }catch{}
 }
}
function forgeComplete(){if(animating||!s?.pending||!['first','forge'].includes(s.pending.type))return;cancelHold();animating=true;const stage=$('forgeStage');if(stage){stage.classList.add('bloom');$('holdFill').style.width='100%';$('holdText').textContent='花びらが舞い始めた…';$('holdForge').disabled=true;close.disabled=true;let petals=$('petals');for(let i=0;i<44;i++){let el=document.createElement('i');el.style.setProperty('--x',((i*37)%100)+'%');el.style.setProperty('--delay',(i%8)*.035+'s');el.style.setProperty('--size',(7+i%5*3)+'px');el.style.setProperty('--spin',(i%2?210:-210)+'deg');petals.append(el)}}const life=s;setTimeout(async()=>{if(life!==s){animating=false;close.disabled=false;return}let start=s.logs.length,id=Game.completeForge(s);if(id){Game.result(s,'顕現',start);s.pending.summonedId=id;tab='home';save();if($('holdText'))$('holdText').textContent='顕現の準備中…';await readyPortrait(id)}animating=false;close.disabled=false;if(s!==life)return;resolved();if(!id)toast('鍛刀の条件を満たしていません')},750)}
function startHold(e){if(hold||animating||e.button!==undefined&&e.button!==0)return;e.preventDefault();let b=$('holdForge');if(!b)return;Sound205.effect('forge');if(e.pointerId!==undefined)b.setPointerCapture?.(e.pointerId);let start=performance.now();hold={timeout:setTimeout(forgeComplete,Game.holdMs(s)),raf:0};function frame(now){if(!hold)return;let f=$('holdFill');if(f)f.style.width=Math.min(100,(now-start)/Game.holdMs(s)*100)+'%';hold.raf=requestAnimationFrame(frame)}hold.raf=requestAnimationFrame(frame);$('holdText').textContent='霊力を込めています…'}
body.addEventListener('pointerdown',e=>{if(e.target.closest('#holdForge'))startHold(e)});body.addEventListener('pointerup',e=>{if(hold)forgeRelease()});body.addEventListener('pointercancel',e=>{if(hold)forgeRelease()});body.addEventListener('lostpointercapture',e=>{if(hold)forgeRelease()});body.addEventListener('contextmenu',e=>{if(e.target.closest('#holdForge'))e.preventDefault()});body.addEventListener('keydown',e=>{if(e.target.id==='holdForge'&&[' ','Enter'].includes(e.key)&&!e.repeat)startHold(e)});body.addEventListener('keyup',e=>{if(e.target.id==='holdForge'&&hold)forgeRelease()});window.addEventListener('blur',()=>{if(hold)forgeRelease()});
function sectionList(items){
 return ['戦闘・歴史改変の阻止','道中の出来事','拾得・顕現'].map(section=>{
   const rows=items.filter(r=>r.section===section);
   return rows.length?`<section class="resolved-items"><h4>${h(section)}</h4>${rows.map(r=>`<p>${h(r.text)}</p>`).join('')}</section>`:'';
 }).join('');
}
function fieldReview(p){
 const items=p.game.history.map(r=>({text:r.summary||r.text,section:r.n>=33?'戦闘・歴史改変の阻止':'道中の出来事'}));
 if(p.foundSword)items.push({text:Game.get(p.foundSword).name+'が顕現した。',section:'拾得・顕現'});
 return sectionList(items);
}
function fieldScene(c,lines){
 return `<p class="field-text">${h(c.description)}</p>${lines.map(([id,t])=>person(id,t)).join('')}`;
}
function miniGame(p){let g=p.game,c=Game.missionCard(p),r=Game.cardRules(p),v=Game.fieldLines(s,p);return `<section class="washi-card"><div class="card-progress">${g.deck.map((_,i)=>`<span class="${i<g.history.length?'done':i===g.index?'current':''}">${i+1}札</span>`).join('')}</div><div class="mini-stats">成果 ${g.score}/${g.deck.length*3} ・ 発見物 ${Math.min(g.bonus,r.bonus)} ・ 最低体力 ${100-Math.max(...p.team.map(id=>s.swords.find(x=>x.id===id).fatigue))}</div><article class="washi-face"><div class="mini-title"><span class="mini-glyph">${h(c.glyph)}</span><div><small>${h(c.label)} · ${g.index+1}/${g.deck.length}</small><h3>${h(c.title)}</h3></div></div>${fieldScene(p.team.length===1&&Add199[p.team[0]]?.cards[c.n]?.単独差分?.地の文?{...c,description:Add199[p.team[0]].cards[c.n].単独差分.地の文}:p.team.length===1&&c.n===18?{...c,description:c.description.replace('刀剣男士たち','刀剣男士')}:c,v)}${g.resolved?`<div class="washi-result followup" data-follow>${!c.auto?'<div class="player-reply">'+h(c.customChoices[g.resolved.choice]?.[0]||'')+'</div>':''}<p>${h(g.resolved.text)}</p>${g.resolved.voice?person(g.resolved.voice.id,g.resolved.voice.text):''}<small>成果 +${g.resolved.score} ／ 体力 ${g.resolved.f<0?'+':''}${-g.resolved.f} ／ 発見物 +${g.resolved.bonus}</small></div>${btn(g.index===g.deck.length-1?(p.genji&&g.resolved.score?'紋様を照合する':'帰還へ'):'次の札へ','gameContinue','','primary wide')}`:`${Game.missionChoices(p).map((o,i)=>btn(o[0],'journeyChoice',i,'choice')).join('')}`}</article>${g.resolved&&g.index===g.deck.length-1?'':btn('途中帰還','journeyRetreat','','wide')}</section>`}
const motifPaths=['M32 5L39 23 58 24 43 37 48 56 32 45 16 56 21 37 6 24 25 23Z','M43 5A27 27 0 1 0 57 43A24 24 0 0 1 43 5Z','M32 5L53 18V46L32 59 11 46V18Z M32 15L43 23V41L32 49 21 41V23Z','M35 4L13 36H29L25 60 52 25H35Z'];
const sealPaths=['M32 25C9 -2 0 31 25 35C-2 54 29 70 32 43C35 70 66 54 39 35C64 31 55 -2 32 25Z','M43 5A27 27 0 1 0 57 43A24 24 0 0 1 43 5Z','M32 4L38 24 56 14 49 34 60 43 38 47 32 61 26 47 4 43 15 34 8 14 26 24Z','M32 4V60M8 18L56 46M8 46L56 18M25 10L32 17 39 10M25 54L32 47 39 54'];
function motifArt(v,invest){return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${(invest?motifPaths:sealPaths)[v]}" fill="${!invest&&v===3?'none':'currentColor'}" fill-rule="evenodd" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`}
const repairHints=new WeakSet();
function repairGame(p){let q=p.puzzle,n=q.matched.length/2,total=q.tiles.length/2,invest=q.kind==='investigationMatch',motifs=invest?INVESTIGATION_MOTIFS:REPAIR_MOTIFS;return `${invest&&p.team?.length?person(p.team[0],Add199[p.team[0]]?.sp[0]||Game.get(p.team[0]).dialogue.journeyBefore[0]):''}<section class="washi-card matching ${invest?'investigation-match':'barrier-match'}"><p>同じ絵柄を2枚ずつ揃える。</p><div class="match-progress"><span>${invest?'照合':'修復'} ${n}/${total}組</span><div class="match-lights">${motifs.slice(0,total).map((v,i)=>`<span class="${q.matched.filter(j=>q.tiles[j]===i).length===2?'lit':''}">${motifArt(i,invest)}</span>`).join('')}</div><span>残り ${2*(q.max-q.tries)-q.open.length%2}枚選択</span></div><div class="repair-grid pairs-${total}">${q.tiles.map((v,i)=>{let match=q.matched.includes(i),open=match||q.open.includes(i);return `<button type="button" class="repair-tile ${match?'matched':''} ${open?'revealed':''}" data-act="repairFlip" data-arg="${i}" aria-label="${open||(!invest&&!p.attack&&repairHints.has(q))?motifs[v]:'伏せた札 '+(i+1)}" ${open||q.open.length>=2||q.tries>=q.max?'disabled':''}>${open||(!invest&&!p.attack&&repairHints.has(q))?motifArt(v,invest)+'<small>'+motifs[v]+'</small>':'<span class="tile-back">◇</span>'}</button>`}).join('')}</div><p class="washi-result match-feedback" aria-live="polite">${q.open.length===2?(q.tiles[q.open[0]]===q.tiles[q.open[1]]?'紋様が揃った！':'異なる紋様だった。'):'伏せた札を2枚選んでください。'}</p>${invest?btn('途中帰還','retreatMatch','','wide'):p.attack?'':btn(repairHints.has(q)?'絵柄を伏せる':'絵柄を表示（簡易）','repairHint','','wide')} </section>`}
let autoMatchTimer=null;
function scheduleMatchNext(){clearTimeout(autoMatchTimer);const state=s,p=state?.pending,q=p?.puzzle;if(!['repair','investigationMatch'].includes(q?.kind)||q.open.length!==2)return;const pair=q.open.join(',');autoMatchTimer=setTimeout(()=>{if(s!==state||s.pending!==p||p.puzzle!==q||q.open.join(',')!==pair)return;if(Game.repairNext(s))sync();},q.tiles[q.open[0]]===q.tiles[q.open[1]]?250:700);}
function lastMoment(p){
 const replied=p.answer!=null;
 const who=p.who;
 const speech=t=>who?person(who,t):'<p>'+h(t)+'</p>';
 const first=!replied&&!p.shown;
 if(first)p.shown=true;
 const scene='<section class="last-scene">'+(first?'<div class="last-cut" aria-hidden="true"></div>':'')+
 '<div class="last-body"><p>結界が裂けた。刃がひらめき、審神者の膝が崩れる。</p>'+
 speech(Add199[p.who]?.cry||'主…ッ！')+(replied?'<p>'+h(Game.lastWords[p.answer])+'</p>'+speech(p.reply)+btn('最期を見届ける','lastReply',3,'primary wide'):
 '<p>駆け寄った近侍の手が、審神者の手を包んだ。</p>'+Game.lastWords.map((t,i)=>btn(t,'lastReply',i,'wide')).join(''))+'</div></section>';
 show('運命の札',scene,'pending',true);
}
function supplyText(text){
 return text.split('\n').map(t=>t==='＊'?'<div class="night-break" aria-label="場面転換">明くる朝</div>':'<p>'+h(t)+'</p>').join('');
}
function supplyPage(p){
 const r=p.supply||p,q=SPIRIT_NIGHTS[r.who][r.variant];
 if(!p.supply&&!p.nightOpened)return '<button type="button" class="night-arrival" data-act="nightOpen"><span class="label203">霊力供給</span><span class="night-orbit">'+portrait(r.who,'night-face')+'</span><strong>'+h(Game.get(r.who).name)+'</strong><span class="night-call">「'+h(q.call)+'」</span><small>続きを読む　›</small></button>';
 return '<article class="night-scene">'+person(r.who,q.call)+prose193(r.who,q.intro)+(p.supply?
 '<section class="night-reply" data-follow><div class="night-choice">◆ '+h(q.choices[r.index])+'</div>'+q.endings[r.index].split('\n＊\n').map((part,i)=>(i?'<div class="dawn200">明くる朝</div>':'')+prose193(r.who,part)).join('')+(r.effect?'<div class="night-effect">'+h(r.effect)+'</div>':'')+'</section></article>'+btn('閉じる','resolve',0,'primary wide'):
 '</article>'+q.choices.map((t,i)=>btn(t,'resolve',i,'choice wide')).join(''));
}
function supplyShelf(){
 return btn('桜（S）から月下美人（SS）へ・試遊','devRun','supplySS','wide')+'<p>人物を選んで、二つの物語とそれぞれの結末を確認できます。試遊は本編に保存されません。</p>'+
 Game.chars().filter(c=>SPIRIT_NIGHTS[c.id]).map(c=>devDetails(c.name,SPIRIT_NIGHTS[c.id].map((q,i)=>'<article class="night-scene"><h3>'+h(q.title)+'</h3>'+supplyText('「'+q.call+'」\n'+q.intro)+q.choices.map((t,j)=>devDetails('◆ '+t,supplyText(q.endings[j]))).join('')+btn('この夜を試す','devRun','resonance:'+c.id+':'+i,'wide')+'</article>').join(''))).join('');
}
function orderedChild104(e){
 // resolve uses the original index, including when resuming a pending choice.
 const active=c=>!!(c.group||c.aptitude||c.trait||Object.values(c.groupBonds||{}).some(Boolean)||Object.values(c.effects||{}).some(Boolean));
 return e.choices.map((c,i)=>({c,i})).sort((a,b)=>Number(active(b.c))-Number(active(a.c)));
}
function historyButtons198(e){
 const rows=orderedChild104(e);
 const button=({c,i})=>`<button class="history-choice choice" data-act="resolve" data-arg="${i}"><strong>${h(c.text)}</strong></button>`;
 return rows.map(button).join('')

}
let visitTimer100;
const vbtn=(label,a,disabled=false)=>btn(label,'vAct',a,'choice wide',disabled)
function vScreen(p){
 clearTimeout(visitTimer100);
 const id=p.visitor,k=p.step,q=VISITORS[id],c=Game.get(id),chapter=q.scenes[p.chapter],masked=id==='yamanbagiri_chougi',speak=t=>masked?mask193(id,'監査官',t):person(id,t);
 let title=q.title,html='';
 if(k==='cut'){
  title='時の政府より入電';
  html='<section class="visitor-seal '+q.tone+'"><div>時 の 政 府　 機 密 通 信</div><b aria-hidden="true">'+({silver:'鑑',copper:'急',wine:'令',moon:'月'})[q.tone]+'</b><h2>'+h(q.seal)+'</h2><div class="dispatch-copy">'+h(q.request)+'</div></section>'+vbtn(q.accept,'accept')+vbtn('辞退する','decline')
 }else if(k==='confirm'){
  title='辞退の確認';html='<p>'+(s.vis100?.people?.[id]?.declines?'今回が最後の機会です。':'5年後以降に条件を満たすと、一度だけ再び届きます。')+'辞退しますか？</p>'+vbtn('依頼に戻る','back')+vbtn('辞退を確定する','refuse')
 }else if(k==='deploy'){
  html=official('通信が途切れた地点へ向かい、調査員を本丸まで護送してください。')+'<p>霊力10を使います。途中帰還した場合も再出動できます。</p>'+vbtn('部隊を編成する','deploy',!Game.ready(s).length||s.spirit<10)+vbtn('準備を整えてから向かう','later')
 }else if(k==='scene'||k==='response'){
  const [name,story,line,options]=chapter;title=name;
  html='<p>'+h(story)+'</p>'+(line?speak(line):'');
  if(k==='scene')html+=options.map((o,i)=>vbtn(o[0],i)).join('');
  else{const [pick,reply]=options[p.pick];html+='<section data-follow>'+player194(pick)+(q.anon?'<p>'+h(reply)+'</p>':speak(reply))+'</section>'+vbtn(masked?'試験を始める':p.chapter+1<q.scenes.length?'閉じる':'次へ','next')}
 }else if(k==='retry'||k==='failed'){
  html=speak(p.message||'さて、半年だ。もう一度、君の手並みを見せてもらおうか。')+(k==='failed'?'<p>半年後、再び試験の案内が届きます。</p>'+vbtn('閉じる','close'):vbtn('再挑戦する','next'))
 }else if(k==='trial'){
  title='監査官の試験';let t=p.trial,locked=t.preview||t.open.length===2;
  html='<p>同じ紋様の札を2枚ずつ揃える。'+(t.preview?'紋様を確認してください。':'')+'</p><div class="visit-score">照合 '+t.hit.length/2+' / 5組　残り '+(t.max-t.tries)+'回</div><div class="visit-board">'+t.tiles.map((v,i)=>{
   let hit=t.hit.includes(i),opened=hit||t.open.includes(i)||t.preview;
   return '<button type="button" class="'+(hit?'done':opened?'shown':'')+'" aria-label="'+(i+1)+'枚目 '+(opened?'星月菱花波'[v]:'伏せ札')+'" data-act="vAct" data-arg="'+i+'" '+(opened||locked?'disabled':'')+'>'+(opened?['✦','☾','◆','❀','≋'][v]:'？')+'</button>'
  }).join('')+'</div><div aria-live="polite" class="visit-score">'+(locked&&!t.preview?(t.tiles[t.open[0]]===t.tiles[t.open[1]]?'一致':'不一致'):'　')+'</div>';
  if(locked)visitTimer100=setTimeout(()=>{if(s?.pending===p&&!suspended&&p.step==='trial'&&Game.visitAct(s,t.preview?'hide':'turn'))sync()},t.preview?2000:700)
 }else if(k==='ready'){
  title=q.anon?'顕現の兆し':'配属の知らせ';
  html=(p.message?person(id,p.message):'')+'<p>'+h(q.ready)+'</p><p>鍛刀所の「新たな縁」から、好きなときに迎えられます。</p>'+vbtn('閉じる','close')
 }else if(k==='joined'){
  title=c.name+'　'+(q.anon?'顕現':'着任');
  html='<section class="visitor-seal '+q.tone+'">'+portrait(id)+'<h2>'+h(c.name)+'</h2></section><p>'+h(q.enter)+'</p>'+(Game.visitBond(s,id)?'<p>'+h(q.bond)+'</p>':'')+person(id,p.message)+vbtn('閉じる','close')
 }
 show(title,html,'pending',true);
 if(k==='response')body.scrollTop=body.scrollHeight
}
function visitShelf(){
 const ids=Object.keys(VISITORS).filter(id=>Game.visitAvailable(s,id));
 if(!ids.length)return '';
 const gov=ids.filter(id=>!VISITORS[id].anon),items=ids.filter(id=>VISITORS[id].anon);
 return '<section class="special208"><h3>新たな縁</h3>'+(gov.length?btn('時の政府に連絡する　'+gov.length+'件','vGov','','primary wide',!!s.pending):'')+items.map(id=>btn(VISITORS[id].anon+'　'+(Game.visitCost(id)[0]?'資源150・':'')+'霊力20','vAsk',id,'wide',!!s.pending)).join('')+'</section>'
}
function visitMenu(){
 if(!sandboxMode)return;
 devTrial=null;devReturnProfile=false;devInspectKey='vList';
 const t=devState(),sample=t||Game.create('',{},101),ids=Object.keys(VISITORS);
 let html=btn('一覧へ','devSection','home')+'<p>初回の辞退から60か月後以降、条件を満たせば一度だけ再提示。再辞退で終了。加入保留は期限なし。下記の五振りを継承した場合、その刀の依頼は届きません。源氏の調査は継承時も発生します。</p>';
 html+=ids.map(id=>{
  const q=VISITORS[id],z=t?.vis100?.people?.[id],has=t?.swords?.some(x=>x.id===id),labels={ready:'加入可能',joined:'加入済み',declined:z?.declines>=2?'再辞退・終了':t?.month>=z?.retryMonth?'再提示の条件待ち':'再提示まであと'+Math.max(0,(z?.retryMonth??(z?.at+60))-t?.month)+'か月',waiting:'滞在・預かり中',retry:'再試験待ち',rescue:'捜索待ち',found:'帰還後の会話待ち',active:'進行中'};
  const rows=Game.visitTests(sample,id);
  const test=(label,stage)=>btn(label,'devRun','visit:'+id+':'+stage,'wide');
  const status=has?'入手済み':labels[z?.state]||(rows.every(a=>a[3])?'条件達成':'未達成');
  const detail=({copper:'捜索は霊力10。途中帰還時は翌月以降に再出動。',silver:'5組を8回以内。半年ごとに再試験。2回目9回、以後10回・冒頭2秒公開。',wine:'滞在6か月。会話は初日・3・6か月、日誌は1・2・5か月。',ash:'条件達成後の通常出陣で25→35→50→75→100％。再発見は条件を満たした次の通常出陣。顕現は資源150・霊力20。',moon:'手動会話15回と、話した相手5振りは別集計。場所では見かけた一振りを記録。依頼と再提示は秋のみ。預かりから3・6か月で続き。顕現は霊力20。'})[q.tone];
  return devDetails(Game.get(id).name+'　'+status,rows.map(([n,a,b,ok])=>'<div>'+(t&&ok?'✓ ':'◇ ')+n+'　'+(t?a+' / ':'')+b+'</div>').join('')+'<p>'+detail+'</p>'+
   test(q.tone==='ash'?'発見札から':'通達・参加／辞退','cut')+q.scenes.map((a,i)=>test(a[0],'s'+i)).join('')+
   (q.tone==='silver'?test('初回試験','trial')+test('再試験・全公開','again')+test('不合格','failed'):'')+
   (q.notes?q.notes.map(([m,n])=>'<p>'+m+'か月　'+h(n)+'</p>').join(''):'')+
   test('加入可能・保留','ready')+test('正式加入','joined')+test('正式加入・縁あり','bond')+test('継承時','heir'))
 }).join('');
 html+=devDetails('髭切・膝丸　検非違使の調査',
 '<p>四歳の鬼の話、または十三歳の源氏の太刀を選ぶ。就任一年・戦闘札を解決して帰還した通常／重要出陣三回・特命調査成功一回。</p>'+
 '<p>霊力10で出陣。調査札二枚、検非違使との戦闘札、紋様合わせの順に進行。初回は二組、追加は三組。初回は各五割。継承時は絵のみ。預けた太刀は鍛刀所から顕現。失敗時は翌月から再挑戦。</p>'+
 btn('政府からの入電・参加／辞退','devRun','genji:0','wide')+
 '<p>一振り目と本丸で雑談か相談を完了し、加入後の戦闘出陣二回、安定70・結束65以上。追加調査で残る一振りへ。</p>'+
 btn('髭切からの相談・膝丸を迎える','devRun','genji:1','wide')+btn('膝丸からの相談・髭切を迎える','devRun','genji:2','wide')+btn('二振りが揃った後・先を歩くのは','devRun','genji:5','wide'));
 show('特殊な出会い',html,'debug')
}
function visitPreview(key){
 const [,id,stage]=key.split(':'),q=VISITORS[id];
 if(stage==='heir')return trialArrival('heir:'+id);
 const t=devMakeState('base');t.swords=t.swords.filter(x=>x.id!==id);t.pending=null;t.spirit=Game.maxSpirit(t);t.resources=300;
 if(stage==='cut'&&q.tone==='ash'){
  if(!Game.active(t).some(x=>x.id==='souza_samonji'))Game.summon(t,'souza_samonji','試験顕現');
  t.month=t.appointed+60;t.stability=85;t.investigationDone=['a','b'];Object.assign(t.vis100,{wins:10,forge:3,roll:4});
  t.pending={type:'sortieOffer',mode:'normal'};Game.startJourney(t,'normal',[t.near]);t.pending.stage='during';return t
 }
 if(stage==='cut'){Game.visitBegin(t,id,'cut');return t}
 const z=Game.visitRecord(t,id);z.answers=[0,0,0];
 if(stage==='joined'||stage==='bond'){
  z.state='ready';t.groupBonds=Object.fromEntries((Game.get(id).bondGroups||[]).map(a=>[a,stage==='bond'?2:0]));Game.visitJoin(t,id)
 }else if(stage==='trial'||stage==='again'){z.fails=stage==='again'?2:0;Game.visitBegin(t,id,'retry');Game.visitAct(t,'next')}
 else if(stage==='failed'){Game.visitBegin(t,id,'failed');t.pending.message='今回はここまでだ。半年後にまた来よう。次は、俺を驚かせてくれるかな？'}
 else if(stage==='ready'){z.state='ready';Game.visitBegin(t,id,'ready')}
 else Game.visitBegin(t,id,'scene',+stage.slice(1));
 return t
}

function nameCalls103(p,m){
 if(!m.calls103||p.branch!==0)return '';
 const n=p.called103||0;
 const lines=m.calls103.slice(0,n).map(t=>'<div class="player-reply">「長谷部」</div>'+person(p.who,t)).join('');
 return lines+(n<m.calls103.length?btn(n?'もう一度「長谷部」と呼ぶ':'「長谷部」と呼ぶ','chatReply',3+n,'choice wide'):'<p class="mini-prose">'+h(m.last103)+'</p>')
}
let bankTimer104;
function bankFace104(value){
 const [i,invest]=({月:[1,true],雪:[3,false],松:[2,false],波:[2,true],梅:[0,true],鳥:[3,true]})[value]
 const name=(invest?INVESTIGATION_MOTIFS:REPAIR_MOTIFS)[i];return {name,html:motifArt(i,invest)+'<small>'+h(name)+'</small>'}
}
function bankPanel104(g){
 const count=g.hit.length/2
 return '<section class="washi-card matching investigation-match bank104"><div class="match-progress" aria-live="polite"><span>'+g.goal+'組で成功</span><strong>'+count+' / '+g.goal+'組</strong><span>残り '+g.left+'手</span></div><div class="repair-grid">'+g.deck.map((v,i)=>{
  const hit=g.hit.includes(i),visible=hit||g.open.includes(i),face=visible?bankFace104(v):{}
  return '<button type="button" class="repair-tile '+(hit?'matched ':'')+(visible?'revealed':'')+'" data-act="bridge104" data-arg="tile'+i+'" aria-label="'+(visible?(hit?'照合済み ':'')+face.name:'伏せた札 '+(i+1))+'" '+(visible||g.open.length===2?'disabled':'')+'>'+(face.html||'<span class="tile-back">◇</span>')+'</button>'
 }).join('')+'</div><div class="bank-status" role="status">'+(g.open.length===2?'違う紋様です':g.open.length?'もう1枚選ぶ':'同じ紋様を2枚選ぶ')+'</div>'+btn('途中帰還','bridge104','back','wide')+'</section>'
}
function bankDraw104(p,initial=false){
 clearTimeout(bankTimer104)
 const g=p.board,html=bankPanel104(g),panel=body.querySelector('.bank104')
 if(initial||!panel)show('両岸の紋様',html,'pending',true)
 else{
  const tmp=document.createElement('template');tmp.innerHTML=html
  const next=tmp.content.firstElementChild
  panel.querySelector('.match-progress').innerHTML=next.querySelector('.match-progress').innerHTML
  panel.querySelector('.bank-status').textContent=next.querySelector('.bank-status').textContent
  const fresh=next.querySelectorAll('.repair-tile')
  panel.querySelectorAll('.repair-tile').forEach((node,i)=>{
   const to=fresh[i]
   if(node.className!==to.className){node.className=to.className;node.innerHTML=to.innerHTML;node.setAttribute('aria-label',to.getAttribute('aria-label'))}
   node.disabled=to.disabled
  })
 }
 if(g.open.length===2)bankTimer104=setTimeout(()=>{
  if(s?.pending!==p||g.open.length!==2)return
  if(Game.kAct(s,'flip')){save();if(modal.open&&modalKind==='pending'&&body.querySelector('.bank104'))bankDraw104(p)}
 },750)
}
function bridgeScreen(p){
 if(p.board)return bankDraw104(p,true)
 const lines=rows=>rows.map(([tag,t])=>tag==='髭'||tag==='膝'?person(tag==='髭'?'higekiri':'hizamaru',t):tag==='注'?'':tag==='政'?official(t):tag==='主'?player194(t):'<p>'+h(t)+'</p>').join('')
 const button=(label,id)=>btn(label,'bridge104',String(id),'choice wide')
 let html='',title=''
 if(p.type==='twin12'){
  let q=twin12[p.who];title='黄昏の橋'
  if(p.cut)html='<div class="dusk104">日暮れの庭<br>橋のたもとに、二振りが待っている。</div>'+button('橋へ向かう',-1)
  else if(p.pick==null)html=lines(p.again?q.again:q.intro)+'<p>'+h(q.warning)+'</p>'+q.choices.slice(0,p.again?3:4).map((v,i)=>button(v.label,i)).join('')
  else {let b=q.choices[p.pick];html=player194(b.label)+lines(p.again&&b.again||b.rows)+button(p.pick===0?'人生の記録へ':'本丸へ',4)}
 }else{
  title=K104[p.key]?.[0]||p.key;html=(p.reply?player194(p.reply):'')+lines(p.rows)
  const dispatch={
   K01:['copper','時 の 政 府　 機 密 通 信','急','検非違使　出現地点の調査'],
   K05:['silver','本 丸　 追 加 調 査','追','水の引く刻'],
   '検非違使との戦闘':['copper','戦 況 報 告','戦','検非違使との戦闘'],

  }[p.key]
  if(dispatch){
   const [tone,source,seal,subject]=dispatch
   title=({K01:'時の政府より入電',K05:'追加調査', '検非違使との戦闘':'検非違使の調査'})[p.key]
   const copy=p.rows.filter(([tag])=>tag!=='注').map(([,t])=>h(t)).join('<br>')
   html='<section class="visitor-seal '+tone+'"><div>'+source+'</div><b aria-hidden="true">'+seal+'</b><h2>'+subject+'</h2><div class="dispatch-copy">'+copy+'</div></section>'
  }
  const arrival=p.options.some(([,act])=>act.startsWith('greet'))?s.k104?.first:/^(K06|ひとりの帰還|帰りを待つ)/.test(p.key)?s.k104?.second:null
  if(arrival)html='<section class="visitor-seal silver">'+portrait(arrival)+'<h2>'+h(Game.get(arrival).name)+'</h2></section>'+html
  if(p.key==='太刀を一振り、拾得'){
   title='調査の帰結'
   html='<div class="bank-report"><strong>◆　太刀を一振り、拾得</strong>'+p.rows.map(([,t])=>h(t)).join('')+'</div>'
  }
  html+=p.options.map(a=>button(...a)).join('')
 }
 show(title,'<section class="bridge104">'+html+'</section>','pending',true);body.scrollTop=0
}
function pending(){if(['k104','twin12'].includes(s?.pending?.type)){running=false;clearInterval(timer);bridgeScreen(s.pending);return}if(s?.pending?.type==='visit100'){running=false;clearInterval(timer);vScreen(s.pending);return}if(s?.pending?.type==='audit191'&&[6,12,18,24].includes(s.pending.stage)&&!s.pending.cutShown&&!s.pending.puzzle?.answers?.length){auditIntro197(s.pending);return}const rebuild=s?.pending?.puzzle;if(rebuild?.kind==='rebuild'&&rebuild.reserve!=null&&(rebuild.turns>=rebuild.reserve||rebuild.tiles.every(v=>v===0))){if(Game.rebuildFinish(s)){resolved();return}}if(['audit191','last191','health191'].includes(s?.pending?.type)){paper191(s.pending);return}if(s?.pending?.type==='farewell'){lastMoment(s.pending);return;}if(Game.recordObservation(s)){resolved();return;}scheduleMatchNext();if(Game.suppressLoyalPending(s)){save();hide();render();return;}let p=s.pending;if(!p)return;if(p.attack&&(p.type==='event'||sandboxMode&&p.puzzle?.kind==='defense')&&!p.cutShown){p.cutShown=true;let cut=document.createElement('dialog');cut.className='transmission-dialog raid-transmission';cut.innerHTML='<button type="button" class="transmission-overlay raid-overlay"><span>時の政府　緊急通信</span><strong>本丸襲撃警報</strong><span>結界に亀裂　敵影を確認</span><small>タップして確認</small></button>';document.body.append(cut);let remove=()=>{if(cut.open)cut.close();cut.remove();};cut.onclick=remove;cut.oncancel=remove;setTimeout(()=>{if(cut.isConnected)cut.showModal();},0);}if(!p.cutShown&&(p.previewMail||p.type==='missionNotice'||p.type==='mission'&&p.id==='report'&&!p.puzzle.answers.length||p.type==='audit191'&&p.stage===12)){dispatch194(p);return}let title='',html='',choices=a=>a.map((t,i)=>btn(t,'resolve',i,'choice')).join('');if(['appeal190','revolt190'].includes(p.type)){page190(p);return}if(p.type==='low189'){running=false;clearInterval(timer);show('近侍からの知らせ','<p>近侍が部隊の様子を伝えに来た。このままでは次の出陣に加われない者がいる。</p>'+person(Game.near(s),notice193[Game.near(s)])+Game.active(s).filter(x=>x.fatigue>=75).map(x=>'<p>'+h(Game.get(x.id).name)+'　'+hp189(x)+'</p>').join('')+'<p>体力25以下では自然回復しません。3か月目から毎月、該当する刀剣男士の信頼−4、本丸の結束も低下します。刀帳からも手入れができます。</p>'+repairButton189()+btn('今は見送る','pass189','','choice'),'pending',true);return}
 if(p.type==='event'&&p.attack){defend189(p);return}
 if(p.type==='spring'){running=false;clearInterval(timer);title='変わらないひと';html=springPage(p)}else if(p.type==='trueName'){
   running=false;clearInterval(timer);
   const r=Game.nameStory(p);title=r.title;
   html='<article class="novel-paper"><div class="row">'+portrait(p.who)+'<strong>'+h(Game.get(p.who).name)+'</strong></div>'+supplyText(r.intro)+'</article>';
   const ask=r.tell&&p.choice===1;
   if(p.choice==null)html+=choices(r.labels);
   else{
    html+='<section data-follow><p class="player-reply">◆ '+h(r.labels[p.choice])+'</p>';
    if(ask)html+=person(p.who,r.ask);
    if(!p.done)html+=btn(r.labels[0],'resolve',0,'choice wide')+btn('「今夜はまだ、秘密にさせて」','resolve',2,'choice wide');
    else{
      if(ask)html+='<p class="player-reply">◆ '+h(p.answer===0?r.labels[0]:'「今夜はまだ、秘密にさせて」')+'</p>';
      html+=supplyText(p.reply)+(p.answer===0?person(p.who,r.heard):'')+btn('閉じる','resolve',4,'primary wide');
    }
    html+='</section>'
   }
 }else if(p.type==='veil'){
    if(p.part===2){running=false;clearInterval(timer)}
    title=p.cut?'境からの声':Game.veilStory(p).title;html=veilPage(p);
 }else if(p.type==='birth'){title='新しい人生';let o=ORIGINS.find(x=>x.id===s.origin);const place=CFG.provinces.includes(s.province)?s.province:CFG.provinces[(s.seed>>>0)%CFG.provinces.length],pref='岡山県 神奈川県 京都府 奈良県 岐阜県 岡山県 大分県 鹿児島県 広島県 青森県 福岡県 島根県 鳥取県 富山県 熊本県 石川県 山口県 福岡県 佐賀県 福井県 東京都'.split(' ')[CFG.provinces.indexOf(place)];
 const scene={ordinary:'小さな手が、差し出された指をぎゅっと握った。そばで見守る家族の顔が、いっせいにほころんだ。',relative:'親族にも誕生の知らせが届いた。遠く離れた本丸で、一人の審神者がその便りを何度も読み返した。',shrine:'産声の合間に、近くの神社から鈴の音が聞こえた。',government:'生まれたばかりの子の枕元で、家族が時の政府の徽章をそっと胸元から外した。'};
 html=`<p>新しい命が生まれた。</p><dl class="birth197"><div><dt>出自</dt><dd>${h(o.name)}</dd></div><div><dt>生まれた土地</dt><dd>${h(pref)} <small>（${h(place)}）</small></dd></div></dl><p>${h(scene[o.id])}</p>${btn('年月を進める','resolve',0,'primary')}`}
 else if(p.type==='childChoice'){let e=childhood192(s,p.id);title=Game.age(s)+'歳　'+e.title;html=`<p>${h(e.text)}</p>${e.history?`<div class="history-picker"><div class="history-topics">${historyButtons198(e)}</div></div>`:orderedChild104(e).map(({c,i})=>'<button class="choice grow192" data-act="resolve" data-arg="'+i+'">'+h(c.text)+(c.aptitude&&s.appointed===null?'<small>適性　'+h(c.aptitude)+' ↑</small>':'')+'</button>').join('')}`}
 else if(p.type==='scout'){title=Game.scoutMeeting(s)?.title||(Game.inheritanceOffer(s)?'本丸の継承':'審神者への道');html=offerPage(p)}
 else if(p.type==='handover'){title=p.opened?'新しい主':'本丸継承';html=heirPage(p)}
 else if(p.type==='name'){title='審神者名の登録';html=`<div class="appointment-letter"><div class="letter-kicker">時の政府 / 人材開発課</div><div class="letter-heading">辞　令</div><p class="letter-intro">貴殿を審神者に任命する。</p><dl class="letter-facts"><div><dt>配属先</dt><dd>${h(s.province||'未定')}本丸</dd></div><div><dt>認定霊力</dt><dd>${h(Game.flower(s))}</dd></div><div><dt>就任時年齢</dt><dd>${Game.age(s)}歳</dd></div><div><dt>就任理由</dt><dd>${h(s.route)}${s.scout?`（${h(Game.get(s.scout)?.scoutAlias)}）`:''}</dd></div><div><dt>出自</dt><dd>${h(ORIGINS.find(o=>o.id===s.origin)?.name)}</dd></div><div><dt>得意分野</dt><dd>${h(s.trait)}</dd></div><div><dt>顕現上限</dt><dd>${Game.capacity(s)}振り</dd></div></dl><label for="saniwaName">氏名（本丸で用いる名）</label><input type="text" id="saniwaName" maxlength="24" value="${h(draftName)}" placeholder="審神者名"><p class="letter-office">時の政府　人材開発課 <span>印</span></p></div>${btn('記名し、辞令を受け取る','name','','primary')}`}
 else if(p.type==='initial'){title='初期刀を選ぶ';html=`${official('これから本丸で共に過ごす最初の刀剣男士を選んでください。')}${Game.chars().filter(c=>c.initial).map(c=>`<div class="row listitem">${portrait(c.id)}<div class="grow"><strong>${h(c.name)}</strong><br><small>${h(c.traits.slice(0,2).join('・'))}</small></div>${btn('選ぶ','initial',c.id)}</div>`).join('')}`}
 else if(p.type==='first'||p.type==='forge'){title=p.type==='first'?'初めての鍛刀':p.kind==='special'?'特別鍛刀':'通常鍛刀';html=forgeScene(p)}
 else if(p.type==='day'){title='今日は何をしようか？';html=`${p.who?person(p.who,p.text||Game.nearLine(s,'nearDay')):'<p>本丸で過ごすひとときを選ぼう。</p>'}${btn('鍛刀する'+(!Game.canSpend(s,CFG.spiritCosts.forge)?'（霊力不足）':''),'normal','','choice',s.resources<CFG.normalCost||!Game.canSpend(s,CFG.spiritCosts.forge)||!Game.candidates(s).length||Game.normalCount(s)>=Game.capacity(s))}${s.tickets>=CFG.ticketCost?btn('特別鍛刀を選ぶ'+(!Game.canSpend(s,CFG.spiritCosts.forge)?'（霊力不足）':''),'daySpecial','','choice',!Game.canSpend(s,CFG.spiritCosts.forge)||!Game.candidates(s).length||!Game.canSpecial(s)):''}${btn('近侍を変更する','dayNear','','choice',Game.active(s).length<2)}${repairButton189()}${btn('内番に参加する','dayDuty','','choice',!Game.available(s).length)}${btn('本丸で過ごす','dayPlaces','','choice')}${btn('現代遠征・万屋','dayOuting',2,'choice',!Game.available(s).some(x=>x.lastOuting!==s.month))}${btn('通常出陣（霊力10）','dayJourney','','choice',!Game.ready(s).length||!Game.canSpend(s,CFG.spiritCosts.normal))}${btn('今日はゆっくり過ごす（霊力＋'+CFG.restSpirit+'）','resolve',1,'choice')}`;html=html.replace(/(<button [^>]*data-act="([a-zA-Z0-9]+)"[^>]*>)([\s\S]*?)<\/button>/g,(all,tag,k,inside)=>icons206[k]?tag.replace('<button ','<button data-icon206="1" ')+icon206(k)+'<span class="daytext208">'+inside+'</span></button>':all)}
 else if(p.type==='spiritWarning'){title='近侍からの休養の提案　霊力不足';html=`<p>霊力が半分以下に減っている。結界の維持にも影響が出始めている。</p>${person(p.who,Game.get(p.who).spiritCare[0])}${btn('休む（霊力・健康回復）','resolve',0,'choice')}${btn('もう少し仕事を続ける','resolve',1,'choice')}`}
 else if(p.type==='routine'){title=p.title;html=`<p>${h(p.intro)}</p>${p.other?(p.entered?choices(Game.routineOptions(p))+btn('戻る','pairBack','','choice'):btn('見守る','resolve',-1,'choice')+btn('話に入る','pairEnter','','choice')):choices(Game.routineOptions(p))}`}
 else if(p.type==='lifeScene'){title=p.title;html=`<p>${h(p.intro)}</p>${p.text?person(p.who,p.text):''}${choices(Game.lifeOptions(p))}`}
 else if(p.type==='romanceStory'){s.pending=null;save();hide();render();return;}
 else if(p.type==='relationship'){let sc=p.scene;title=sc.title;html=loyalPage(p.who,sc)+Game.relationOptions(s,p).map((t,i)=>btn(t,'resolve',i,'choice wide',!Game.relationAllowed(s,p,i))).join('')}
 else if(p.type==='result'&&(p.loyal174||p.loyal169)){title=p.title;html=loyalResult195(p)+btn('閉じる','resolve',0,'primary wide')}

 else if(p.type==='chat'&&p.mini){let m=p.mini;title=m.title;html=`<p class="mini-prose">${h(m.intro)}</p>${m.script?m.script.map(([i,text])=>i===null?`<p class="mini-prose">${h(text)}</p>`:person(p.who,text)).join(''):person(p.who,m.voice)}${p.round===0?m.choices.map((t,i)=>btn(t,'chatReply',i,'choice')).join(''):`<div class="player-reply" data-follow>${h(m.choices[p.branch])}</div>${m.replyScripts?.[p.branch]?.map(([i,t])=>i===null?`<p class="mini-prose">${h(t)}</p>`:person(p.who,t)).join('')||person(p.who,m.replies[p.branch])}<section class="followup"><p class="mini-prose">${h(m.outcomes[p.branch])}</p></section>${nameCalls103(p,m)}${btn('閉じる','endChat','','primary wide')}`}`;}
 else if(p.type==='personal'){let c=Game.get(p.who);title=c.event.title;html=`<p>${h(c.event.intro)}</p>`+person(c.id,c.event.line)+choices(c.event.choices)}
 else if(p.type==='resonance'||p.type==='result'&&p.supply){const r=p.supply||p;title=SPIRIT_NIGHTS[r.who][r.variant].title;html=supplyPage(p)}
 else if(p.type==='result'&&p.summonedId){title='顕現';let id=p.summonedId;html=`<div class="summon-reveal">${portrait(id,'summon-large')}<h3>${h(Game.get(id).name)}</h3><small>${h(Game.get(id).type)}</small><div class="summon-dialogue">${p.rows.filter(x=>x.id===id).map(x=>`<p>${h(x.text)}</p>`).join('')}</div></div>${p.rows.filter(x=>!x.id&&x.text.startsWith('霊力')).map(x=>`<p class="hint">${h(x.text)}</p>`).join('')}${btn('閉じる','resolve',0,'primary wide')}`}
 else if(p.type==='result'&&p.miniSummary){title=p.title;let m=p.miniSummary;html=`<section class="washi-card"><h3>${h(m.title)}</h3><p>${h(m.text)}</p>${p.afterWardRaid?'<p>結界の異変がまだ収まらない。</p>':''}${m.who?person(m.who,m.line):''}${btn('閉じる','resolve',0,'primary wide')}</section>`}
 else if(p.type==='result'&&p.gift208){
 title=p.title;html='<div class="panel208 gift208"><p>'+h(p.rows[1].text)+'</p><p>'+h(p.rows[2].text)+'</p>'+person(p.gift208,p.rows[3].text)+'<small>'+h(p.rows[4].text)+'</small>'+btn('閉じる','resolve',0,'primary wide')+'</div>'
 }else if(p.type==='result'&&Number.isInteger(p.season207)){title=p.title;html='<article class="view207 season'+p.season207+'"><p>'+h(p.rows[1].text)+'</p><small>'+h(p.rows[2].text)+'</small></article>'+btn('閉じる','resolve',0,'primary wide')}
 else if(p.type==='result'){title=p.continued?p.title.replace(/・結果$/,''):p.title;html=priorScene(p)+(p.choiceEvent||p.continued?'<section class="followup" data-follow>'+dailyResultRows(p)+'</section>':dailyResultRows(p))+btn('閉じる','resolve',0,'primary wide')}
 else if(p.type==='missionNotice'){let m=MISSIONS.find(m=>m.id===p.id);title='時の政府より入電';html=`<div class="dispatch-note194">特命調査　／　審神者 Lv.${m.level}</div>${official('貴本丸に特命調査を依頼します。準備が整い次第、調査を開始してください。')}<h3>${h(m.name)}</h3><p>報酬：特別鍛刀札${m.reward}枚</p>${btn('調査に向かう','noticeStart',m.id,'primary wide')}${btn('保留する','resolve',0,'choice')}`}
 else if(p.type==='sortieOffer'){let j=JOURNEY_TYPES[p.mode];title=p.genji?'検非違使の調査':p.search100?'先行調査員の捜索':j.name;html=`${teamForm(p.mode)}${btn(p.genji?'翌月以降に再調査する':p.search100?'出動を延期する':p.voluntary?'自由時間に戻る':'今回は見送る','resolve',1,'choice')}`}
 else if(p.type==='journey'){let j=JOURNEY_TYPES[p.mode],g=p.game;title=p.genji?(s.k104.clue?'検非違使の追加調査':'検非違使の調査'):j.name;html=p.stage==='before'?`<section class="washi-card"><p>${p.team.map(id=>h(Game.get(id).name)).join('、')} · ${g.deck.length}札</p>${person(p.team[0],p.mode==='light'&&Game.get(p.team[0]).dialogue.light103?.[0]||p.team.length===1&&Add199[p.team[0]]?.out[0]||Game.get(p.team[0]).dialogue.journeyBefore[0])}${btn('任務へ進む','journeyAdvance','','primary wide')}${btn('途中帰還','journeyRetreat','','wide')}</section>`:p.stage==='during'?miniGame(p):p.stage==='drop'?`<section class="washi-card"><h3>帰り道の一振り</h3><p class="field-text">${h(DROP_FIND)}</p>${person(p.finder||p.team[0],DROP_LINES[p.finder||p.team[0]])}${btn('本丸へ持ち帰る','revealSortieDrop','','primary wide')}</section>`:p.stage==='dropReveal'?`<p>${h(DROP_HOME)}</p><div class="summon-reveal">${portrait(p.dropId,'summon-large')}<h3>${h(Game.get(p.dropId).name)}</h3><div class="summon-dialogue">${p.dropRows.filter(x=>x.id===p.dropId).map(x=>`<p>${h(x.text)}</p>`).join('')}</div></div>${btn('本丸に迎える','finishSortieDrop','','primary wide')}`:`<section class="washi-card"><h3 class="journey-outcome">${g.history.some(r=>r.n===47)?'任務を終えて':h(p.outcome)}</h3>${fieldReview(p)}<p>成果 ${g.score}/${g.deck.length*3}・発見物 ${Math.min(g.bonus,Game.cardRules(p).bonus)}</p>${person(p.team[0],Game.returnVoice(s,p.team[0],p))}${Game.careOptions(p).map((t,i)=>btn(t,'journeyCare',i,'choice')).join('')}</section>`}
 else if(p.puzzle?.kind==='defense'){const q=p.puzzle,drawn=q.drawn||[],cards=q.cards||[];title='本丸防衛';html=`<section class="raid-card-game"><div class="front195"><span>本丸防衛戦</span><strong>${q.stage==="ready"?["壱　大門","弐　渡り廊下","参　母屋前"][Math.min(2,drawn.length)]:"戦闘終了"}</strong></div><p>${q.stage==='ready'?['門扉が軋んだ。敵の先陣が門を破り、庭へなだれ込んでくる。','刃がぶつかり、火花が散る。渡り廊下にも敵影が走った。','母屋の前で刀剣男士たちが踏みとどまる。ここが正念場だ。'][Math.min(2,drawn.length)]:'最後の敵影が消えた。再び侵入されぬよう、今のうちに結界を張り直そう。'}</p><div class="raid-stat">健康 ${s.health} ・ 霊力 ${s.spirit}/${Game.maxSpirit(s)} ・ 結束 ${s.unity} ・ 安定度 ${s.stability}</div>${q.stage==='ready'||cards.length?`<p role="status">残る札　${3-drawn.length}枚　／　一枚ずつ引いて応戦</p><div class="raid-deck">${Array.from({length:3},(_,i)=>{const face=drawn.includes(i),c=face?Game.raidCardInfo(cards[i]):null;return `<button type="button" class="raid-card ${face?'revealed':''}" data-act="raidDefense" data-arg="${i}" ${face||q.stage!=='ready'?'disabled':''} aria-label="${face?h(c.name):'札 '+(i+1)+' を引く'}"><span aria-hidden="true">${face?h(c.symbol):'◇'}</span><small>${face?h(c.name):'札 '+(i+1)}</small></button>`;}).join('')}</div>${drawn.map((i,j)=>`<div class="raid-reveal"><strong>${h(Game.raidCardInfo(cards[i]).name)}</strong><p>${h(q.replies[j])}</p></div>`).join('')}`:''}${q.stage==='cleared'?`<p class="raid-finish">${q.outcome==='secured'?'防衛完了':'政府の支援で防護を確保'}</p>`+btn('結界再構築へ','raidRebuild','','primary wide'):''}</section>`;}

 else if(p.puzzle?.kind==='rebuild'){let q=p.puzzle,n=q.tiles.filter(v=>v===0).length;title='結界再構築';html=`<section class="washi-card rebuild-game"><p>タップで右に90°。全て上向きか残り0手で自動判定。</p>${q.charge!=null?`<small>霊力${q.charge}%で＋${q.bonus}手（20%で1手）</small>`:''}<p role="status">整 ${n}/${q.tiles.length}${q.reserve!=null?`　残り ${Math.max(0,q.reserve-q.turns)} / ${q.reserve}　防護力 ${q.support}/100<br><progress max="${q.reserve}" value="${Math.max(0,q.reserve-q.turns)}" style="width:100%"></progress>`:""}</p><div class="rebuild-grid" style="--rebuild-cols:${q.size}">${q.tiles.map((v,i)=>`<button type="button" class="rebuild-tile ${v===0?'aligned':''}" data-act="rebuildTurn" data-arg="${i}" ${q.reserve!=null&&q.turns>=q.reserve?"disabled":""} aria-label="札${i+1} ${['上','右','下','左'][v]}向き"><span aria-hidden="true" style="transform:rotate(${v*90}deg)">↑</span><small>${v===0?'整':'　'}</small></button>`).join('')}</div>${q.reserve==null?btn('再構築を完了する','rebuildFinish','','primary wide',n!==q.tiles.length):''}${btn('現在の状態で結果を確認','rebuildFinish','partial','wide',n===q.tiles.length)}</section>`;}
 else if(p.type==='event'&&p.care){let q=p.care,n=q.actions.length;title='療養の一日';html=`<section class="cold-paper"><p>無理をせず、ゆっくり体を休めよう。療養 ${n}/3</p>${Array.from({length:Math.min(n+1,3)},(_,i)=>{let v=Game.careVisit(p,i);return (v?v.narration?`<p>${h(v.text)}</p>`:person(v.id,v.text):'')+(i<n?`<p class="muted">${h(Game.careActions[q.actions[i]])}</p>`:'')}).join('')}</section>${n<3?Game.careActions.map((t,i)=>btn(t,'careStep',i,'choice',q.actions.includes(i))).join(''):btn('療養を終える','careFinish','','primary wide')}`;}
 else if(['repair','investigationMatch'].includes(p.puzzle?.kind)){title=p.type==='crisis'?(p.attack?'襲撃対応・紋様合わせ':'結界修復・紋様合わせ'):MISSIONS.find(m=>m.id===p.id).name;html=repairGame(p)}
 else if(p.type==='mission'&&p.id==='report'){title='本丸の活動報告';let q=p.puzzle;html=`${Add199[Game.near(s)]?person(Game.near(s),Add199[Game.near(s)].rp[0]):''}<section class="washi-card report-game"><p>書類と政府の確認項目を照合し、活動報告をまとめる。</p><div class="card-progress">${q.target.map((_,i)=>`<span class="${i<q.answers.length?'done':i===q.answers.length?'current':''}">${i+1}</span>`).join('')}</div>${q.answers.length<q.target.length?`<h3>${h(q.questions[q.answers.length])}</h3>${q.options.map(v=>btn(v,'answer',v,'choice',q.answers.includes(v))).join('')}`:`<h3>報告書がまとまりました。</h3>${btn('提出する','finishPuzzle','','primary wide')}`}${btn('入力をやり直す','resetPuzzle','','wide',!q.answers.length)}${btn('簡易提出（自動採点）','reportQuick','','wide',!!q.answers.length)}<p class="hint">結束・適性による既存の自動採点。満点を保証しません。</p>${btn('今回は見送る','skipReport','','wide')}</section>`}
 else if(p.type==='event'&&p.id==='seasonalCold'){const v=window.COLD_VISITS?.[p.who],ev=EVENTS.find(e=>e.id===p.id);title='風邪のお見舞い';html=`<article class="cold-paper"><div class="cold-kicker">季節の小さな出来事 · お見舞い</div><p>${h(ev.text)}</p>${v?`<p>${h(Game.get(p.who).name)}が訪ねてきた。目に留まったのは、${h(v[0])}。</p>${person(p.who,v[1])}`:p.who?person(p.who,Game.get(p.who).dialogue.care[0]):''}<p>今日は急ぎの用事を置いて、静かな時間を過ごそう。</p></article>${choices(ev.choices.map(c=>c.text))}`;}
 else if(p.type==='event'&&EVENTS.find(e=>e.id===p.id)?.reform){let d=EVENTS.find(e=>e.id===p.id).reform;title=d.title;html=`<article class="daily-short"><p>${h(d.text)}</p>${d.script.map(([i,text])=>i===null?`<p>${h(text)}</p>`:person(d.cast[i],text)).join('')}${!d.branches.length?`<p>${h(d.ending)}</p>`:''}</article>${d.branches.length?choices(Game.eventOptions(p)):btn('見守った','resolve',0,'primary wide')}`;}
 else if(p.type==='event'||p.type==='anniversary'){let ev=p.type==='anniversary'?ANNIVERSARY:EVENTS.find(e=>e.id===p.id);title=p.type==='anniversary'?`${p.anniversaryYear||Game.years(s)}周年 · ${ev.title}`:p.attack?'本丸襲撃警報':p.wardPreRaid?'結界維持':ev.title;let lines=p.lines||[p.who?{id:p.who,text:p.type==='anniversary'?Game.nearLine(s,'anniversary'):Game.get(p.who).dialogue[ev.speaker||'daily']?.[0]}:null].filter(Boolean);html=`<p>${h(p.attack?'政府から本丸襲撃警報が届いた。':p.wardPreRaid?'結界に揺らぎが見つかった。先に維持を行い、異変が収まるか確認しよう。':ev.text)}</p>${!lines.length&&p.who?`<p class="muted">居合わせた刀：${h(Game.get(p.who)?.name)}</p>`:''}${lines.map(l=>person(l.id,l.text)).join('')}${ev.game?'<p class="hint">強い霊力は時空の異変を引き寄せることがあります。紋様を整えて結界を安定させます。霊力 '+(p.attack?CFG.ward.attackSpirit:CFG.ward.maintenanceSpirit)+' 消費・健康 '+(p.attack?CFG.ward.attackHealth:CFG.ward.maintenanceHealth)+' 消耗（平穏では健康消耗なし）。不足分は政府の補助があります。</p>'+btn(p.attack?'本丸防衛へ':'紋様パズルへ','crisis','','primary'):choices(Game.eventOptions(p))}`}
 else if(p.puzzle){title=p.type==='crisis'?'結界の紋様を整える':MISSIONS.find(m=>m.id===p.id).name;let q=p.puzzle;html=`<p class="muted">参加：${p.team.map(id=>h(Game.get(id).name)).join('、')||'政府支援'}</p>`;if(q.kind==='report'){html+=official('報告内容を確認しました。活動報告を提出してください。')+btn('提出する','finishPuzzle','','primary')}else{html+=`<p>${['pattern','sortie'].includes(q.kind)?'表示された紋様と同じ順番で選択してください。':q.kind==='sort'?'資料を古い年代から順に選択してください。':'確認項目に対応する書類を選んでください。'}</p>`;if(q.kind==='sortie')html+='<div class="hint">出陣：時空の紋様を照合し、部隊の帰還を支援する架空パズルです。</div>';if(['pattern','sortie'].includes(q.kind))html+=`<div class="puzzle">${q.target.map(v=>`<span class="tile">${h(v)}</span>`).join('')}</div>`;if(q.kind==='match'&&q.answers.length<q.target.length)html+=`<div class="hint">${h(q.questions[q.answers.length])}</div>`;html+=`<p class="muted">${q.answers.length}/${q.target.length} 選択済み</p><div class="puzzle">${q.answers.map(v=>`<span class="tag">${h(v)}</span>`).join('')}</div><div class="puzzle-options ${h(q.kind)}">${q.options.map(v=>btn(v,'answer',v,'choice',q.answers.length>=q.target.length||q.kind!=='pattern'&&q.answers.includes(v))).join('')}</div>${btn('提出する','finishPuzzle','','primary',q.answers.length!==q.target.length)}${btn('自動解決','autoPuzzle')}${btn('入力をやり直す','resetPuzzle')}`}}
 show(title,html,'pending',true);
 if(p.type==='result'||p.type==='journey'||p.type==='chat'||p.care)body.scrollTop=0;if(p.care?.actions.length)body.scrollTop=body.scrollHeight;
 if(p.type==='chat'&&p.called103){body.scrollTop=body.scrollHeight;return}
 if(p.type==='spring'&&p.choice!=null||p.type==='trueName'&&p.choice!=null||p.type==='veil'&&p.pick!=null||p.answer!=null&&['scout','handover'].includes(p.type)||p.supply||p.type==='result'&&p.briefFrom||p.type==='chat'&&p.round===2||p.type==='journey'&&p.stage==='during'&&p.game.resolved&&!Game.missionCard(p).auto)revealFollowup();
 armAuto();
}
function places207(){
 const sightings=Game.rooms208(s);
 const rooms=Game.dailyPlaces.map(p=>{
  const q=sightings[p.id];
  return '<button class="room208 '+p.id+'" data-act="dailyPlace" data-arg="'+p.id+'" '+(q?'':'disabled')+'><strong>'+p.name+'</strong><span>'+(q?p.name+'で'+h(Game.get(q.id).name)+'を見かけた。':'今は誰もいない。')+'</span></button>'
 }).join('');
 show('本丸で過ごす','<div class="panel208 rooms208">'+btn('特定の刀剣男士に会いに行く','dayChat','','primary wide')+rooms+btn('本丸のために使う・贈り物','budget207','','wide')+btn('戻る','reopen','','wide')+'</div>','pending',true)
}
function spendEffect(k,effect){return k==='meal'&&s.unity>=100?'結束は上限です。皆で食卓を囲みます。':effect}
function cost207(k){const [,r,t]=Game.options207[k];return r?'資源 '+r:'霊力 '+t}
function stock208(){
 return '<div class="stock208"><span>資源 <b>'+s.resources+'</b></span><span>霊力 <b>'+s.spirit+'</b></span></div>'
}
function budget207(){
 const list=Object.entries(Game.options207).map(([k,[label,,,effect]])=>{
 const reason=Game.lock207(s,k);
 return '<button data-act="ask207" data-arg="'+k+'" class="buy208" '+(reason?'disabled':'')+'><strong>'+label+'</strong><b>'+cost207(k)+'</b><small>'+spendEffect(k,effect)+(reason?' ／ '+reason:'')+'</small></button>'
 }).join('');
 show('本丸のために使う・贈り物','<div class="panel208">'+stock208()+'<p>自由時間を一度使います。次の画面で確認してから決定できます。</p>'+list+btn('戻る','dayPlaces','','wide')+'</div>','pending',true)
}
function ask207(k,id){
 const fail=Game.lock207(s,k,id);if(fail){toast(fail);return}
 if(k==='gift'&&!id){
  const list=Game.available(s).map(x=>{
   let reason=Game.lock207(s,k,x.id);
   return '<button data-act="ask207" data-arg="gift|'+x.id+'" class="pick208" '+(reason?'disabled':'')+'>'+portrait(x.id)+'<span><strong>'+h(Game.get(x.id).name)+'</strong><small>'+h(Game.notes207[x.id][4])+(reason?' ／ '+reason:'')+'</small></span></button>'
  }).join('');
  show('贈り物を渡す相手','<div class="panel208">'+stock208()+'<p>一振りに半年に一度。資源30で、好感度が最大4上がります。</p>'+list+btn('戻る','budget207','','wide')+'</div>','pending',true);return
 }
 const [label,r,t,effect]=Game.options207[k],before=r?s.resources:s.spirit;
 const name=id?Game.get(id).name:'',item=id?Game.notes207[id][4]:label;
 show(id?'贈り物の確認':'自由時間の過ごし方','<div class="panel208"><section class="confirm208">'+(id?portrait(id)+'<p>'+h(name)+'へ</p>':icon206({ward:'dayPlaces',fix:'mend189',meal:'dayOuting',view:'dayDuty'}[k]))+'<h3>'+h(item)+'</h3><p>'+spendEffect(k,effect)+'</p></section><div class="stock208"><span>'+cost207(k)+' 消費</span><span><b>'+before+' → '+(before-r-t)+'</b></span></div><p>決定すると自由時間を一度使います。</p>'+btn(id?'贈り物を渡す':'決定する','spend207',k+'|'+(id||''),'primary wide')+btn('戻る',id?'ask207':'budget207',id?'gift':'','wide')+'</div>','pending',true)
}
function sword(id){
 const x=s.swords.find(x=>x.id===id),c=Game.get(id);if(!x||!c)return;
 const mood=Game.mood207(s,x),stage=stage192(s,x)||Game.relationName(x,s)||'共通の交流';
 const history=[...(x.pastInteractionRecords||[]),...(x.relationship?.history||[])];
 const focus=s.interactionFocus===id,locked=!!s.pending;
 const html='<div class="panel208 blade208"><section class="bio208">'+portrait(id)+'<div><strong>'+h(c.type)+' ・ '+h(x.role)+'</strong><p>'+h(x.status)+' ／ 在籍'+Math.floor((s.month-x.joined)/12)+'年'+(s.initial===id?(s.heirId===id?' ／ 継承':' ／ 初期刀'):'')+'</p>'+hp189(x)+'</div></section>'+
 '<div class="relation208"><small>関係</small><strong>'+h(stage)+'</strong></div>'+
 (mood?'<aside class="mood207"><strong>今の気持ち</strong><p>'+h(mood)+'</p></aside>':'')+
 '<div class="duo208">'+btn('話す','talk',id+'|random','primary',!Game.available(s).includes(x)||locked)+btn(s.near===id?'近侍に任命中':'近侍に任命する','near',id,'',s.near===id||x.status==='離脱'||locked)+'</div>'+repairButton189(id)+
 btn(focus?'交流を優先中':'この刀をもっと知る','interactionFocus',id,'wide',focus||x.status==='離脱')+
 (!Game.loyalHidden(s,id)&&Game.relationshipEvent(s,x)?btn('関係性について話す','relationship',id,'wide',locked):'')+
 '<details '+(s.settings.stats?'open':'')+'><summary>好感度と信頼度</summary>'+statusGauge('好感度',x.affection,100)+statusGauge('信頼度',x.trust,100)+'</details>'+
 '<details><summary>刀剣のこと</summary><p>'+h(c.traits.join('・'))+'</p><p>'+h(c.theme)+'</p><p>'+h((c.groups||[]).join(' ／ '))+'</p></details>'+
 '<details><summary>物語と交流の記録</summary>'+(Game.romanceName(x)?'<p>'+h(Game.romanceName(x))+'　'+x.romance.progress+'/'+Game.romanceData(x.id).length+'場面</p>':'')+
 (Novel.data[id]&&Novel.progress(id,s).completed.length?btn('読了済みの物語を読む','replayList',id,'wide'):'')+history.map(m=>'<p><strong>'+h(m.title)+'</strong><br>'+h(m.choice)+'<br>'+h(m.reply)+'</p>').join('')+(!history.length?'<p>交流を重ねると、ここに記録が残ります。</p>':'')+'</details>'+
 btn('この刀の思い出・日誌を読む','swordMemory',id,'wide')+'<div id="talkResult"></div></div>';
 show(c.name,html,'sword')
}
function forge208(){
 const cand=Game.candidates(s),free=Math.max(0,Game.capacity(s)-Game.normalCount(s)),cost=CFG.spiritCosts.forge;
 const reason=s.pending?'進行中の出来事を終えてください。':!cand.length?'鍛刀で迎えられる刀はすべて揃いました。':s.spirit<cost?'霊力が不足しています。休憩や時間経過で回復します。':'';
 const normal=reason||(!free?'通常枠に空きがありません。':s.resources<CFG.normalCost?'資源が不足しています。':'');
 const special=reason||(s.tickets<CFG.ticketCost?'特別鍛刀札があと'+(CFG.ticketCost-s.tickets)+'枚必要です。':!Game.canSpecial(s)?'今は特別鍛刀を行えません。':'');
 return '<div class="card panel208 smith208"><h2>鍛刀所</h2>'+stock208()+'<section class="fire208"><small>通常枠の空き　'+free+'振り</small><h3>通常鍛刀</h3><p>資源 '+CFG.normalCost+'　・　霊力 '+cost+'</p>'+btn('鍛刀する','normal','','primary wide',!!normal)+(normal?'<small>'+normal+'</small>':'')+'</section>'+
 '<section class="special208"><small>使用回数　'+Game.specialUsed(s)+' / 3回</small><h3>特別鍛刀</h3><p>刀剣男士を選んで、通常枠の外に迎えます。</p><p>特別鍛刀札 '+s.tickets+' / '+CFG.ticketCost+'枚　・　霊力 '+cost+'</p>'+(special?'<small>'+special+'</small>':'')+(s.tickets>=CFG.ticketCost&&Game.canSpecial(s)&&cand.length?forgeList203(cand,!!special):'')+'</section>'+visitShelf()+(Game.kShelf(s)?btn(Game.kShelf(s),'bridge104','shelf','primary wide'):'')+'</div>'
}
function swordMemory(id,page=0){let x=s.swords.find(x=>x.id===id);if(!x)return;let rows=Game.swordMemories(s,id),size=40,max=Math.max(1,Math.ceil(rows.length/size));page=Math.max(0,Math.min(max-1,Number(page)||0));let start=page*size;show(Game.get(id).name+'の思い出',`<p class="hint">古い順 · 全${rows.length}件（思い出と個別の日誌・発言）</p><div class="row between">${btn('前の頁','swordMemory',id+'|'+(page-1),'',page===0)}<small>${page+1} / ${max}頁</small>${btn('次の頁','swordMemory',id+'|'+(page+1),'',page===max-1)}</div><div class="memory-list">${rows.slice(start,start+size).map(m=>`<article class="memory-row"><small>${h(m.stamp)} · ${h(m.kind)}</small><p>${h(m.text)}</p></article>`).join('')||'<p>まだ記録はありません。</p>'}</div>${btn('刀帳の詳細へ戻る','sword',id,'wide')}`,'sword');modal.scrollTop=0;}
function epiloguePanel(e,index=e.epilogueIndex||0){let a=e.epilogue||Game.lifeEpilogue(s);if(!a.length)return '';let i=Math.max(0,Math.min(a.length-1,index)),v=a[i];return `<section class="life-epilogue"><div class="eyebrow">人生の年代記 · ${i+1} / ${a.length}</div><h3>${h(v.title)} <small>${v.from}～${v.to}歳</small></h3><p>${v.appointed?'審神者への就任。 ':''}${v.joins.length?'この時期に迎えた刀：'+h(v.joins.join('、')):'この時期の暮らしを振り返る。'}</p><p class="hint">記録 ${v.count}件・思い出 ${v.totalMemories}件</p>${v.records.map(m=>`<article class="memory-row"><small>${h(m.stamp)}${m.id?' · '+h(Game.get(m.id)?.name):''}</small><p>${h(m.text)}</p></article>`).join('')||'<p>この時期の個別の思い出は記録されていない。</p>'}<div class="row between">${btn('前の時代','epilogue',i-1,'',i===0)}${btn(i===a.length-1?'個別後日談へ':'次の時代へ','epilogue',i+1,'primary')}</div></section>`;}
function ordered194(picker){return (picker?.dataset.order||'').split(',').filter(Boolean)}
function player194(text){
 const clean=String(text).replace(/^(?:◆|→|審神者(?:の行動)?[：:])\s*/u,'');
 return '<div class="sani194"><span>審神者</span><div>'+h(clean)+'</div></div>'
}
function format194(root){
 for(const el of root.querySelectorAll('.player-reply,.system.choice,.night-choice,.novel-selected,.arrival-answer > strong,p:not(.bubble),.system.story')){
  if(el.closest('button,.sani194,.speech,.dev-trial-tools')||el.children.length)continue;
  const t=el.textContent.trim();
  if(!el.matches('.player-reply,.system.choice,.night-choice,.novel-selected,.arrival-answer > strong')&&!/^(?:◆|審神者(?:の行動)?[：:])/.test(t))continue
  const n=document.createElement('template');n.innerHTML=player194(t);const item=n.content.firstChild;
  if(el.hasAttribute('data-follow'))item.setAttribute('data-follow','');
  el.replaceWith(item)
 }
}
const audits197={6:['改善要請','本丸の運営状況を確認してください','時の政府から、本丸の運営について改善を求める書状が届いた。'],12:['監査通告','改善がないまま半年経つと、立入監査へ','先の改善要請に続き、時の政府から正式な監査通告が届いた。'],18:['立入監査','改善がないまま半年経つと、最終審査へ','門を叩く音が三度、朝の静けさを破った。門の向こうに、時の政府の印を掲げた人影がある。'],24:['最終審査','不合格で解任','朱の封が施された最後の照会状が届いた。この審査で、今後も本丸を任されるかどうかが決まる。']};
function auditIntro197(p){
 const k=p.stage,[title,sub,story]=audits197[k],visit=k===18;
 const portrait=visit?mask193(p.who,'時の政府　監査官',p.who==='ichimonji_norimune'?'やあ、朝早くにすまないねえ。立入監査に来たよ。通してもらえるかい？':'時の政府から立入監査に来た。審神者に取り次いでくれるかな。'):'';
 const emblem=visit?'<path d="M7 26L40 9L73 26H7ZM13 32H67M18 33V69M62 33V69M25 38H55V68H25ZM40 38V68M31 51H34M46 51H49M10 70H70"/>':'<rect x="7" y="19" width="66" height="44" rx="3"/><path d="M8 21L40 45L72 21M8 61L30 38M72 61L50 38"/><circle cx="40" cy="43" r="7" fill="currentColor"/>';
 const card=`<section class="dispatch200 lvl${k}"><div class="seal200">時の政府　${visit?'来訪':k===24?'至急・親展':'新着書状'}</div><svg aria-hidden="true" viewBox="0 0 80 80" width="70" height="70" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${emblem}</svg><div class="subject200">${title}</div><div class="steps200" aria-label="監査 第${k/6}段階">${[6,12,18,24].map(n=>'<i class="'+(k>=n?'done':'')+'"></i>').join('')}</div><div class="message200">${story}</div><div class="next200">${sub}</div></section>`;
 show(visit?'本丸の門前':k===24?'時の政府より緊急入電':'時の政府より入電',card+portrait+btn(visit?'門を開け、監査官を迎える':k===24?'照会状を開き、審査に進む':'書状を開く','readDispatch194','','primary wide'),'pending',true);body.scrollTop=0
}
function dispatch194(p){
 const report=p.id==='report',audit=p.type==='audit191',m=MISSIONS.find(v=>v.id===p.id);
 const topic=report?'本丸活動報告のお願い':audit?'監査の通告':'特命調査の発令';
 const message=report?'先の任務の成果と本丸の近況について、定例のご報告をお願いいたします。お手元に記録をご用意ください。':audit?'貴本丸の運営につき、監査に関する書状をお届けします。至急、封をお切りください。':'貴本丸に特命調査「'+(m?.name||'')+'」を命じます。詳細は同封の指令書にてご確認ください。';
 show('時の政府より入電','<section class="missive194"><div class="seal194" aria-hidden="true">時</div><small>時の政府　発　／　審神者　殿</small><h3>'+h(topic)+'</h3><p>'+h(message)+'</p><div class="cord194"></div></section>'+btn(report?'記録を開く':audit?'書状を開く':'指令書を開く','readDispatch194','','primary wide'),'pending',true)
}

function teamForm(mode,missionId=''){let xs=Game.active(s),ready=Game.ready(s),cost=Game.spiritCost(mode,missionId||null),essential=mode==='important'||!!missionId,affordable=Game.canSpend(s,cost),limit=CFG.journey.teamMax;let selected=Game.savedTeam(s,mode,missionId);return `${missionId?'':`<label>調査方針<select id="journeyPolicy">${JOURNEY_POLICIES.map((x,i)=>`<option value="${i}">${h(x.text)}</option>`).join('')}</select></label><small class="policy195">${s.pending?.genji?'調査札2枚の後に戦闘札。慎重は体力温存、積極は資源、意見の尊重は信頼を重視。':'戦闘は最低1回。慎重は休憩、積極は戦闘と資源、意見の尊重は絆を重視。'}</small>`}<p class="hint">霊力消費 ${cost} ／ 現在 ${s.spirit}/${Game.maxSpirit(s)}${!affordable?(essential?'・不足分は政府が補助':'・霊力不足'):''}</p><p class="muted"><span id="teamCount">${selected.length}/${limit}振り</span></p><div class="team-picker" data-order="${h(selected.join(','))}" data-limit="${limit}" data-mode="${h(mode)}" data-mission="${h(missionId)}">${xs.map(x=>`<label class="check ${fatigueClass(x)}"><input type="checkbox" class="teamCheck" value="${h(x.id)}" data-unavailable="${ready.includes(x)?0:1}" ${selected.includes(x.id)?'checked':''} ${!ready.includes(x)||selected.length>=limit&&!selected.includes(x.id)?'disabled':''}><span class="order194" aria-hidden="true">${selected.includes(x.id)?selected.indexOf(x.id)+1:''}</span>${portrait(x.id)} ${h(Game.get(x.id).name)} <small>${h(x.status)}・${hp189(x)}</small></label>`).join('')}</div>${btn(missionId?'調査に向かう':mode==='light'?'遠征する':'出陣する',missionId?'startMission':'startJourney',missionId||mode,'primary wide',!selected.length||(!affordable&&!essential))}`}
function limitTeam(changed){let xs=[...body.querySelectorAll('.teamCheck')],limit=+(body.querySelector('.team-picker')?.dataset.limit||CFG.journey.teamMax);if(xs.filter(x=>x.checked).length>limit&&changed)changed.checked=false;let n=xs.filter(x=>x.checked).length;for(let x of xs)x.disabled=x.dataset.unavailable==='1'||(!x.checked&&n>=limit);const picker=body.querySelector('.team-picker');if(!picker)return;
 const prev=ordered194(picker),now=xs.filter(x=>x.checked).map(x=>x.value),order=[...new Set([...prev.filter(id=>now.includes(id)),...now])];picker.dataset.order=order.join(',');
 for(const x of xs){const i=order.indexOf(x.value);x.nextElementSibling.textContent=i<0?'':String(i+1);x.setAttribute('aria-label',Game.get(x.value).name+(i===0?' 隊長':i>0?' '+(i+1)+'番':''))}
 if($('teamCount'))$('teamCount').textContent=n+'/'+limit+'振り';
 const start=body.querySelector('[data-act=startMission],[data-act=startJourney]');if(start)start.disabled=!n||(!picker.dataset.mission&&picker.dataset.mode!=='important'&&!Game.canSpend(s,Game.spiritCost(picker.dataset.mode,null)));
}

function mission(id){let m=MISSIONS.find(x=>x.id===id);if(!m)return;show(m.name,`<p>${h(m.desc)}</p><p class="hint">達成報酬：特別鍛刀札 ${m.reward}枚（人生全体の上限まで）</p>${teamForm('important',id)}`,'mission')}

const icons206={
 normal:'M3 8h18l-5 5h-4v3l4 4H4l4-4v-3z M7 8V5h6v3',
 daySpecial:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z M18 5h4m-2-2v4',
 dayNear:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0Z',
 mend189:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 dayDuty:'M12 22v-8Q2 14 2 5Q12 5 12 14Q12 3 22 3Q22 13 12 14M5 22h14',
 dayPlaces:'M2 11l10-8 10 8H2M5 11v10h14V11M10 21v-6h4v6',
 dayOuting:'M4 8h16l1 13H3zM8 10V6a4 4 0 0 1 8 0v4',
 dayJourney:'M8 13L18 3l3-1-1 5-9 9M5 11l8 8M8 15l-6 6M2 18l4 4',
 resolve:'M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z',
 play:'M6 3l14 9-14 9z',choose:'M3 12l6 6L21 5',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 chat:'M3 4h18v13H10l-6 4v-4H3zM7 9h10M7 13h6'
};
function icon206(k){return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons206[k]+'"/></svg>'}
function guide206(){
 const row=(label,steps)=>'<section class="flow206"><strong>'+label+'</strong><ol>'+steps.map(([k,t])=>'<li>'+icon206(k)+t+'</li>').join('')+'</ol></section>';
 return row('人生の進め方',[['play','再生する'],['choose','行動を選ぶ'],['book','日誌を読む']])+row('就任後、気になる一振りと話すには',[['dayPlaces','本丸で過ごす'],['dayNear','特定の刀剣男士に会いに行く'],['chat','相手を選んで「話す」']])
}

function help(){let sections=[['最初にすること','「新しい人生を始める」を選び、再生します。子どもの頃は、気になる場所や好きな過ごし方を選んでみましょう。縁のある刀剣男士に出会いやすくなります。'],
['本丸を任されたら','審神者名を登録し、最初の一振りを迎えます。本丸を継承した場合は、待っていた刀剣男士が初期刀です。初鍛刀は画面の案内に沿って霊力を込めましょう。'],
['時間を進める・止める','「次へ」で一度だけ進みます。×1〜×8は再生の速さです。自分で選びたいときはAUTOをオフに。選択画面を一旦閉じたら「イベントを再開」で戻れます。'],
['刀剣男士と仲良くなる','自由時間に話したり、一緒に出かけたりしてみましょう。刀帳で関係の変化を確認できます。恋刀に選べるのは一振りです。同じ刀の恋刀と忠臣の物語を同じ人生で両方進めることはできません。'],
['出陣・遠征の準備','最初に選んだ①が隊長です。選んだ刀をもう一度押すと外せます。体力が赤い刀は出撃できません。自由時間に手入れをしましょう。'],
['戦闘を増やすには？','出陣・遠征は戦闘が必ず1回。積極策では、追加戦闘が出るまで残りの枠ごとに40％で抽選し、最大2戦になります。慎重策では休憩が出やすくなります。疲れたら途中帰還もできます。'],
['特命調査と結界の違い','紋様合わせは同じ絵を2枚ずつ探します。結界再構築は札を押して矢印をすべて上に向けます。霊力が多いほど操作できる回数が増え、残り0手で自動判定されます。'],
['困ったときは「状態」を確認','霊力や健康が低ければ休養を。時の政府から指摘が届いたら、書状にある目標値と改善方法を確認しましょう。指摘が1件以下になると監査の進行が戻ります。'],
['もっと親しくなるには','刀帳で一振りを開くと「今の気持ち」が読めます。「この刀をもっと知る」で、自由時間に優先して会いたい相手を選べます。'],['資源と霊力の使い道','「本丸で過ごす」から「本丸のために使う・贈り物」を選びます。ご馳走、贈り物、修繕、結界補強、季節の景趣はすべて任意です。'],['記録を残す','このブラウザに進行状況が保存されます。端末を替える前や新しい人生を始める前に、セーブ管理でデータを書き出しておくと安心です。'],['プレイ記録の集計','表示は約6時間ごとに更新します。未送信分はこのブラウザで保管し、通信が回復したら再送します。通常プレイではブラウザごとのランダムなIDと保存済みの解除実績IDを、終幕では人生ごとの別のIDと達成実績IDを集計先に送信します。審神者名や日誌、セーブ本体は送りません。同じブラウザで複数の人生を終えた場合も、解除率では1件、人生の累計では周回ごとに1回と数えます。']];show('遊び方',`<div class="stack guide1113"><p class="hint">まずは「再生」。選択肢が出たら時間が止まるので、ゆっくり選べます。</p>${guide206()}${sections.map(([title,text],i)=>`<details ${i===0?'open':''}><summary>${h(title)}</summary><p>${h(text)}</p></details>`).join('')}${btn('閉じる','helpClose195','','wide')}</div>`,'settings');}
function tempoSettings(){return `<div class="tempo-settings"><h3>プレイテンポ</h3><label>モード<select id="tempoMode">${Object.entries(Tempo.modes).map(([k,n])=>`<option value="${k}" ${Tempo.mode(s)===k?'selected':''}>${h(n)}</option>`).join('')}</select></label><p class="hint">AUTOをONにした時だけ行動方針が働きます。交流重視は自由時間・通常出陣を簡易選択、進行重視は一部の日常も自動選択、じっくりは通常AUTOを使用します（自由時間は方針を優先）。結果は必ず手動で閉じます。</p><label>自由時間の方針<select id="tempoDay">${Object.entries({manual:'毎回選ぶ',rest:'休養する',chat:'目標の刀／近侍と会話（返答は手動）',duty:'目標の刀／近侍と畑仕事（選択は手動）'}).map(([k,n])=>`<option value="${k}" ${Tempo.day(s)===k?'selected':''}>${h(n)}</option>`).join('')}</select></label><label class="check"><input type="checkbox" id="tempoSkip" ${Tempo.skip(s)?'checked':''}>通常・軽い出陣を自動で見送る</label><p class="hint">重要な物語や危機は手動で確認します。AUTOがOFFなら選択を待ちます。</p></div>`;}
function settings(){let set=s?.settings||CFG.defaultSettings;show('設定',`${Sound205.controls()}${btn('遊び方','help','','wide')}<div class="life-settings" ${!s?'hidden':''}>${s?tempoSettings():''}<label class="check"><input type="checkbox" data-setting="stats" ${set.stats?'checked':''}>関係性の数値を表示</label><label class="check"><input type="checkbox" data-setting="peaceful" ${set.peaceful?'checked':''}>穏やかな人生モード</label><label>時間経過の細かさ<select id="detail"><option value="normal" ${set.detail==='normal'?'selected':''}>標準・年齢に合わせる</option><option value="short" ${set.detail==='short'?'selected':''}>短時間・行動と出陣の間隔を広げる</option><option value="slow"  ${set.detail==='slow'?'selected':''}>詳細・就任後は1か月ずつ</option>${s?`<option value="goalFast" ${Game.fastEnabled(s)?'selected':''} ${Game.goalStatus(s).achieved?'':'disabled'}>目標達成後・高速進行</option>`:''}</select></label><p class="hint">設定は現在の人生に保存されます。重要なイベントの選択は自動で行いません。</p></div>${s&&!titleScreen?btn('最初の画面へ戻る','title','','wide'):''}<div class="bug-contact"><span>不具合・バグ報告</span><a href="https://x.com/gameinfo_bousi?s=11" target="_blank" rel="noopener noreferrer">連絡先（X） ↗</a></div>${btn('閉じる','close')}`,'settings')}
function manage(update){show('本丸運営',`<p class="manage195">資源を増やしたいときは「任務重視」、結束と健康を立て直すときは「暮らし重視」を選べます。</p>${Game.near(s)?person(Game.near(s),update||Game.nearLine(s,'manage')):''}<p>運営方針を決めると、毎月の処理に反映されます。</p>${[['balanced','均衡重視'],['care','暮らし重視'],['work','任務重視']].map(([k,t])=>btn(t,'policy',k,s.policy===k?'selected':'')).join('')}<h3>設備修繕</h3><p>資源200で安定度を最大8回復します。</p>${btn('設備を修繕する','facility','','',s.resources<200||s.stability>=100)}<h3>近侍</h3>${attendant203('near')}`,'manage')}
let photoUrl188=null;
function releasePhoto188(){
 if(photoUrl188){URL.revokeObjectURL(photoUrl188);photoUrl188=null}
}
async function preparePhoto188(state,withText=false){
 const panel=document.createElement('section');
 panel.className='photo188';
 show(withText?'人生の記録を共有':'人生の記録を写真に保存','<p role="status">PNG画像を作成しています…</p>','photo');
 body.append(panel);
 const active=()=>modal.open&&modalKind==='photo'&&panel.isConnected;
 try{
  const blob=await Share.image(state);
  if(!active())return;
  if(!blob?.size)throw Error('empty');
  const filename='yaiba-'+state.ending.key+'-'+Date.now()+'.png';
  let payload=null;
  try{
   const file=new File([blob],filename,{type:'image/png'});
   const data={files:[file]};
   if(withText)data.text=Share.text(state);
   if(typeof navigator.share==='function'&&navigator.canShare?.(data))payload=data;
  }catch{}
  const tip=body.querySelector('[role=status]');
  const fallback='画像を長押しして、写真への保存項目があれば選んでください。';
  tip.textContent=payload?(withText?'共有先を選ぶと、画像と結果のテキストを渡します。':'共有メニューで「画像を保存」または「フォト」などを選んでください。表示される項目は端末によって異なります。'):fallback;
  if(payload){
   const send=document.createElement('button');
   send.type='button';send.className='primary wide';
   send.textContent=withText?'共有先を選ぶ':'共有メニューを開く';
   send.onclick=async()=>{
    send.disabled=true;
    try{await navigator.share(payload)}
    catch(err){if(active()&&err.name!=='AbortError')tip.textContent='共有メニューを開けませんでした。'+fallback}
    finally{send.disabled=false}
   };
   panel.append(send);
   const help=document.createElement('p');help.className='hint';help.textContent='保存先が見つからない場合は、下の画像を長押ししてください。';panel.append(help);
  }
  const img=document.createElement('img');
  img.src=photoUrl188=URL.createObjectURL(blob);
  img.alt=state.ending.title+'　人生の記録（PNG）';
  img.style.cssText='display:block;width:100%;height:auto;max-height:none;pointer-events:auto;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto;touch-action:auto';
  const dl=document.createElement('button');dl.type='button';dl.className='wide';dl.textContent='ファイルとしてダウンロード';dl.onclick=()=>Save.download(filename,blob);
  panel.append(img,dl);
  body.scrollTop=0;
 }catch(err){if(active())body.querySelector('[role=status]').textContent='画像を作成できませんでした。いったん閉じて、もう一度お試しください。'}
}

function endingSample104(t){
 if(!sandboxMode||!devTrial||!t.ending)return t
 const e=t.ending,book=e.partner||t.readerTrack?.book
 const names=Game.chars().filter(c=>c.id!==book).sort((a,b)=>b.name.length-a.name.length)
 const province=CFG.provinces.slice().sort((a,b)=>b.length-a.length)[0]
 const longest=names[0].id
 const sample={...t,layoutTrial:true,name:'花咲小路千代乃',province,initial:t.initial||longest,near:t.near||longest,
  childChoices:{...t.childChoices,festival192:1},rank:5,birthRank:0,missionCount:128,investigationDone:Array(12).fill(1),
  swords:names.map((c,i)=>({id:c.id,relationship:{route:'loyal',progress:6},summonKind:i===1?'初鍛刀':''}))}
 if(book)sample.swords.push({id:book})
 const moments192=life192Rows(sample)
 const first104=achievementCatalog().filter(a=>a.id.startsWith('meet:')||a.id.startsWith('loyal:')&&names.some(c=>a.id.startsWith('loyal:'+c.id+':'))||a.id.startsWith('end:')&&a.test(t)).map(a=>a.id)
 return {...t,layoutTrial:true,name:sample.name,province,moments192,first104}
}
function renderEnding(){const view=endingSample104(s);let e=s.ending;app.innerHTML=`<section class="card ending stack ${tone193(e)}">${e.farewell199?`<section class="closing199"><p>${h(e.farewell199[0])}</p>${person(e.farewellWho,e.farewell199[1])}<p>${h(e.farewell199[2])}</p></section>`:''}${view.layoutTrial?'<small>表示確認用　忠臣・思い出・実績は試遊用の例です。達成率は全体の集計値です。</small>':''}${page192(view)}<h3>今回初めて解除した実績</h3><div class="ending-achievements">${achievementCatalog().filter(a=>view.first104?.includes(a.id)).map(a=>`<p>◇ ${h(a.title)}${LifeStats.badge(a.id)}</p>`).join('')||'<p>今回の初解除はありません。</p>'}</div>${LifeStats.status()}<div class="row">${btn('写真に保存（PNG）','png','','primary')}${btn('SNS共有','share')}${btn('結果をコピー','copy')}${btn('セーブを書き出す','export')}</div>${btn('新しく人生を始める','newLegacy','','primary wide')}${btn('過去の人生記録','archive','','wide')}${btn('最初の画面に戻る',sandboxMode?'devExit':'title','','wide')}${LifeStats.footer()}</section>`;LifeStats.fill(app,s,sandboxMode)}
// Export the same ending layout with all chronological pages expanded. No state mutation.
window.YaibaEndingExport=function(){const src=app.querySelector('.ending');if(!src||!s?.ending)return null;let root=src.cloneNode(true);let end=root.querySelector('.record193');if(!end)return null;while(end.nextElementSibling)end.nextElementSibling.remove();let old=root.querySelector('.life-epilogue');if(old){let div=document.createElement('div');div.innerHTML=(s.ending.epilogue||Game.lifeEpilogue(s)).map((_,i)=>epiloguePanel(s.ending,i)).join('');old.replaceWith(...div.children);}for(let el of root.querySelectorAll('button,input,select,textarea'))el.remove();for(let el of root.querySelectorAll('.row'))if(!el.textContent.trim()&&!el.children.length)el.remove();return {root,width:Math.max(300,Math.round(src.getBoundingClientRect().width))};};
function encounterHint104(id){
 const tip=twin12[id]?'鬼の話か源氏の太刀を選び、出陣と特命調査を重ねよう。もう一振りの手掛かりは、先に迎えた刀との会話から。':VISITORS[id]?.hint;
 return tip?'<p class="v-hint">'+h(tip)+'</p>':'';
}
function encounters(preview=false){
 preview=preview===true&&sandboxMode;
 const cs=Game.chars(),seen=new Set(preview?cs.map(c=>c.id):Save.encounters(s));
 const schools=bySchool203(cs,true);show(preview?'刀剣記録・全解放（確認用）':'刀剣記録',`<p class="muted">${preview?'確認用の表示です。実際の刀剣記録は変わりません。':'これまで顕現して出会った刀剣男士の記録。周回を越えて残ります。'}</p><p>確認済み ${cs.filter(c=>seen.has(c.id)).length} / ${cs.length} 振り</p>${[...schools].map(([label,cs])=>`<details class="school199" open><summary>${h(label)}　${cs.filter(c=>seen.has(c.id)).length} / ${cs.length}</summary><div class="encounter-list">${cs.map((c,i)=>seen.has(c.id)?`<div class="row listitem encounter-card">${portrait(c.id)}<div class="grow"><h3>${h(c.name)}</h3><small>${h(c.type)} · 出会い済み</small>${encounterHint104(c.id)}</div></div>`:`<div class="row listitem encounter-card unknown"><span class="unknown-icon" aria-hidden="true">？</span><div class="grow"><h3>？？？</h3><small>未確認</small>${encounterHint104(c.id)}</div></div>`).join('')}</div></details>`).join('')}${preview?btn('裏コマンドへ戻る','devSection','home','wide'):btn('閉じる','close','','wide')}`,preview?'trialEncounters':'free')}

function archive(){let a=Save.archive(),read=Novel.ids.reduce((n,id)=>n+Novel.progress(id).completed.length,0),total=Novel.ids.reduce((n,id)=>n+Novel.data[id].length,0);show('過去の人生記録',`<div class="bond-recap"><strong>全周回の累計読了：${read} / ${total}話</strong><p class="hint">過去の記録は累計として保持しています。新しい人生の刀帳には引き継ぎません。</p></div>`+(a.length?a.map((x,i)=>`<div class="listitem stack"><h3>${h(x.name)} · ${h(x.ending?.title)}</h3><small>${Math.floor(x.month/12)}歳 ／ ${h(x.ending?.reason)}</small>${btn('記録を見る','archDetail',i)}</div>`).join(''):'<p>まだエンディング記録はありません。</p>'),'archive')}
function debug(){if(!sandboxMode)return;devProfile(debugId,'dialogue');}
function enterDev(){if(sandboxMode){developerMenu();return}sandboxBackup={state:s,snapshot:s?JSON.parse(JSON.stringify(s)):null,tab,titleScreen,draftName};s=s?JSON.parse(JSON.stringify(s)):null;devTrial=null;devInspectKey=null;debugSection='home';devReturnProfile=false;sandboxMode=true;running=false;clearInterval(timer);hide();developerMenu()}
function exitDev(){window.stopLab?.();if(!sandboxMode)return;devReviewOrigin=false;devReviewQuery='';hide();devTrial=null;devInspectKey=null;novelView=null;autoReading=false;replayBook=null;s=sandboxBackup.state;tab=sandboxBackup.tab;titleScreen=sandboxBackup.titleScreen;draftName=sandboxBackup.draftName;sandboxMode=false;sandboxBackup=null;running=false;suspended=false;cooldownUntil=0;render();if(s?.pending&&!titleScreen)pending()}
const devTabs={overview:'概要',dialogue:'台詞・会話・外出',loyal:'忠臣ルート',romance:'恋刀ルート',daily:'固有イベント・誘い',groups:'二振り以上・日誌'};
const devFields={dialogue:'通常会話',scenes:'分岐会話',event:'固有イベント',relationship:'関係性',outingStories:'外出',lifeInvite:'人生の誘い',spiritCare:'霊力・休養',daily:'日常',season:'季節',low:'低い関係値',high:'高い関係値',line:'台詞',title:'題名',text:'本文',intro:'導入',choices:'選択肢',replies:'返答',outcomes:'結果',effects:'効果',open:'会話',name:'名称',after:'後日談',ending:'結末',summon:'顕現',first:'初鍛刀',trust:'信頼',long:'長い年月',elder:'晩年',reunion:'再会（前世の縁）',task:'任務',care:'休養',scout:'勧誘',chatReply:'会話の返答',chatEnd:'会話終了',childhoodEcho:'幼少期の思い出',nearDay:'近侍の日常',anniversary:'周年',manage:'運営',pairOpen:'刀同士の会話開始',pairAnswer:'刀同士の返答',pairReply:'交流への反応',chatClose:'会話終了',replyLow:'親しみが浅い時の返答',replyHigh:'親しみが深い時の返答',followLow:'親しみが浅い時の続き',followHigh:'親しみが深い時の続き',journeyBefore:'出陣前',journeyReturn:'帰還',journeyCare:'帰還後の休養',topics:'話題',close:'終了',near:'近侍',personal:'個別',pair:'刀同士',duty:'内番',gameReturn:'任務帰還',gameCare:'任務後の気遣い',goodbye:'見送り',events:'イベント',eventChoices:'イベントの選択',unfinished:'未完了の会話',gameDuring:'任務中',gameBefore:'任務前',goodbyeClose:'別れの会話',consult:'相談',chatEffects:'会話の効果',relations:'刀同士の関係',groups:'所属グループ'};
function devLabel(k){return devFields[k]||k.replace(/([a-z])([A-Z])/g,'$1 $2')}
function devReadable(v){if(v===null||v===undefined)return '<span class="muted">なし</span>';if(typeof v!=='object')return `<p class="dev-value">${h(v)}</p>`;if(Array.isArray(v))return v.length?`<div class="dev-values">${v.map(devReadable).join('')}</div>`:'<span class="muted">なし</span>';return Object.entries(v).map(([k,x])=>`<div class="dev-field"><small>${h(devLabel(k))}</small>${devReadable(x)}</div>`).join('')}
function devDetails(label,content){return `<details class="dev-detail"><summary>${h(label)}</summary><div class="dev-detail-body">${content}</div></details>`}
// 日常結果だけ既読の導入を省略。日誌・重要場面・保存済み旧結果は従来通り。
function revealFollowup(){
 const el=body.querySelector?.('[data-follow]');
 if(!el?.getBoundingClientRect)return;
 body.scrollTop=Math.max(0,el.getBoundingClientRect().top-body.getBoundingClientRect().top+body.scrollTop-14);
}
function priorScene(p){
 if(!p.briefFrom)return '';
 return '<div class="prior-scene">'+p.rows.slice(0,p.briefFrom).map(r=>r.id?person(r.id,r.text):r.kind==='choice'?player194(r.text):'<p>'+h(r.text)+'</p>').join('')+'</div>';
}
function dailyResultRows(p){const rows=p.rows||[];if(!Number.isInteger(p.briefFrom))return rows.map(x=>x.id?person(x.id,x.text):`<div class="system ${h(x.kind)}">${h(x.text)}</div>`).join('');const visible=rows.slice(p.briefFrom),stats=[];let html=visible.map((x,i)=>{if(x.id)return person(x.id,x.text);let t=x.text;if(i===visible.length-1&&x.kind==='story'){const prefix=t.startsWith('作業を終えた。')?'作業を終えた。':'';const v=t.slice(prefix.length).replace(/^結果：/,'');if(v==='数値の変動なし'||/^(?:資源|経験|健康|霊力|結束|安定度|.+の(?:好感度|信頼度|体力)) [＋-]\d+(?: ／ .+)?$/.test(v)){stats.push(v);return prefix?`<div class="system story">${h(prefix)}</div>`:'';}}return `<div class="system ${h(x.kind)}">${h(t)}</div>`;}).join('');return html+(stats.length?`<details class="daily-effects"><summary>数値の変化</summary><p>${h(stats.join(' ／ '))}</p></details>`:'');}
function devDailyMix(){const st=devState(),rows=st?Game.dailyToneDistribution(st):Object.entries(Game.dailyWeights({size:1})).map(([key,target])=>({key,target,name:Game.dailyNames[key]}));return `<h3>日常会話の抽選</h3><p class="hint">新しい日常抽選：活動可能な刀の数に応じ、一振り・二振り・群像劇・連続物語を配分。候補がない枠は再配分します。場所選択は自由時間の枠内で行います。健康・危機・人生の節目・重要ルートの判定は従来どおりです。</p>${rows.map(r=>`<p>${h(r.name)}：目標 ${r.target}%${st?` ／ 候補 ${r.count}件 ／ 再配分後 ${r.probability.toFixed(1)}% ／ 軽快な内容 ${r.lightProbability.toFixed(1)}%`:''}</p>`).join('')}<p class="hint">${st?'軽快な場面の条件付き合計 '+rows.reduce((n,r)=>n+r.probability*r.lightProbability/100,0).toFixed(1)+'% ／ 現在の本編状態での日常抽選時の条件付き比率（この月の発生確率ではありません）。':'本編セーブなし：目標値のみ表示。'}</p>`;}
function devNav(){return `<div class="dev-nav section-switch">${[['home','進行・結末'],['relationship','恋刀・忠臣'],['events','日常・共通イベント'],['profiles','刀剣別資料'],['field','出陣・遠征の札'],['games','ミニゲーム'],['quality','品質・校正']].map(([k,n])=>btn(n,'devSection',k,debugSection===k?'selected':'')).join('')}</div>`}
function devState(){return sandboxBackup?.snapshot||null;}
// Keep the menu, character sheets, descriptions and sandbox on the same event list.
function devCurrentEvents(){return EVENTS.filter(e=>!e.legacyOnly&&e.id!=='managementWarning'&&(!e.cast||e.cast.every(id=>Game.get(id))))}
function devConditions(key){const st=devState(),[kind,id]=key.split(':');const showRows=rows=>[...rows].sort((a,b)=>Number(b.ok===false)-Number(a.ok===false)).map(r=>'<div class="test197"><b>'+(r.ok==null?'条件':r.ok?'達成':'未達')+'</b><span>'+String(r.label).split('。').filter(Boolean).map(h).join('<br>')+'</span></div>').join('');let rows=[];
 if(kind==='event'){const e=devCurrentEvents().find(x=>x.id===id);if(!e)return '';const dedicated={health:'通常抽選：健康41〜59・前回療養から12か月以上で35%の判定',crisis:'通常の結界修復、または異変抽選→結界維持→襲撃判定',illness:'通常設定で75歳未満の寿命、または体調悪化後の誕生月判定',seasonalCold:'健康40以上・前回から12か月以上。季節・健康・霊力で確率変動',managementWarning:'悪化6か月で要請、12か月で通告、18か月で立入、24か月で最終審査'};if(dedicated[id]){rows=[{label:dedicated[id],ok:null}];if(st){const add=(label,ok)=>rows.push({label,ok});add('本丸就任済み・終了前',st.appointed!==null&&!st.ending);add('保留イベントなし',!st.pending);if(id==='health')add('健康60未満（現在 '+st.health+'）',st.health<60);if(id==='illness')add('45歳超（現在 '+Game.age(st)+'）または休養後の専用状態',Game.age(st)>45||!!st.afterRestIllness);if(id==='crisis'){add('結界異変の基本抽選確率 '+(100*CFG.crisisChance).toFixed(2)+'%',null);add('本丸設立後12か月以上',st.appointed!==null&&st.month-st.appointed>=CFG.ward.raidMinMonths);add('異変の月次抽選 '+(100*Game.raidAttemptChance(st)).toFixed(2)+'%',null);add('達成率100／75以上／50以上／50未満で突破5／10／25／55％。危険1項目につき＋5ポイント。現在 '+Game.risk189(st)+'項目',null);add('前回の異変から '+CFG.ward.raidCooldown+'か月以上',st.lastRaid==null||st.month-st.lastRaid>=CFG.ward.raidCooldown);}if(id==='seasonalCold'){add('健康40以上（現在 '+st.health+'）',st.health>=40);add('前回から12か月以上',st.month-(st.eventSeen?.seasonalCold??-100000)>=12);add('活動可能な刀あり',Game.available(st).length>0);const season=Game.season(st),base=st.health>=80?.005:st.health>=60?.01:.02;const chance=base*(st.month<=(st.raidColdUntil??-1)?3:1)*(season===3?2:season===1?.6:1)*(st.spirit<=Game.maxSpirit(st)*.35?1.5:1);add('上記条件達成時の月次判定 '+(100*chance).toFixed(3)+'%（他イベント優先あり）',null);}if(id==='managementWarning'){const xs=Game.active(st).filter(x=>st.month-x.joined>=12),avg=xs.length?xs.reduce((a,x)=>a+x.trust,0)/xs.length:100,tired=xs.length?xs.filter(x=>x.fatigue>=50).length/xs.length:0;const bad=[avg<30,tired>=.4,st.unity<30,st.stability<30,st.spirit<=Game.maxSpirit(st)*.25,st.resources<30].filter(Boolean).length;add('悪化条件2項目以上（現在 '+bad+'/6）',bad>=2);add('現在の継続 '+(st.managementMonths||0)+'か月。6・12・24か月到達時に勧告',null);}add('現在：健康'+st.health+'／安定'+st.stability+'／結束'+st.unity+'／霊力'+st.spirit,null);}}else{rows=[{label:'本丸就任済み・活動可能な刀あり',ok:st?st.phase==='honmaru'&&Game.available(st).length>0:null},{label:'通常イベント予定月に達する（他の優先イベントがない時）',ok:st?st.month>=st.nextEvent:null}];if(st)rows.push(...Game.eventConditions(st,e));else rows.push(...Game.eventConditions(Game.create('',{},1),e).map(r=>({...r,ok:null})));const category=Game.dailyCategory(e);rows.push({label:'日常カテゴリ：'+(Game.dailyNames[category]||'対象外')+' ／ 1振り・2～4振り・5振り以上の基本重み '+[1,2,5].map(size=>Game.dailyWeights({size})[category]??0).join('／'),ok:null});rows.push({label:'カテゴリ内の未経験重み '+CFG.unseenEventWeight+'倍（カテゴリ比率は別）',ok:null});if(st){rows.push({label:'保留イベントなし・終了前',ok:!st.pending&&!st.ending});const d=Game.dailyDistribution(st).find(x=>x.key===category);rows.push({label:'現在のカテゴリ内候補 '+(d?.count||0)+'件／再配分後 '+(d?.probability||0).toFixed(1)+'%（日常抽選に進んだ場合）',ok:(d?.count||0)>0});rows.push({label:'現在の未経験補正：'+(st.eventSeen?.[e.id]===undefined?CFG.unseenEventWeight:1)+'倍',ok:null});}}}
 else if(kind==='child'){const e=CHILD_EVENTS.find(x=>x.id===id);if(e)rows=[{label:`${e.age}歳以降・未選択${e.preOnly?'・就任前のみ':'・就任後は18歳まで'}`,ok:st?st.month>=e.age*12&&!st.childChoices[id]&&(st.appointed===null?e.age*12<=st.appointmentAt:!e.preOnly&&e.age<=18&&e.age*12>=st.appointed):null}];}
 else if(kind==='mission'){const m=PLAYABLE_MISSIONS.find(x=>x.id===id),add=(label,ok)=>rows.push({label,ok:st?ok:null});add('本丸就任済み・保留イベントなし・終了前',!!st&&st.appointed!==null&&!st.pending&&!st.ending);if(id==='report'){const due=st?(Game.scheduledDue(st,'report')??(st.appointed+CFG.activityReport.firstMonths)):null;add(`定期活動報告：初回就任${CFG.activityReport.firstMonths}か月、以後${CFG.activityReport.intervalMonths}か月ごと`,!!st&&st.month>=due);add('次の予定月：'+(due??'—'),null);}else if(m){add('審神者レベル '+m.level+'以上（現在 '+(st?Game.level(st):'—')+'）',!!st&&Game.level(st)>=m.level&&Game.unlocked(st));add('任務未達成',!!st&&!st.investigationDone?.includes(id));add('依頼が提示されている',!!st&&st.offers?.some(o=>o.id===id));add('編成可能な刀が1振り以上（最大 '+CFG.journey.teamMax+'振り）',!!st&&Game.ready(st).length>0);add('必要霊力 '+CFG.spiritCosts.mission+'（不足時は政府補助）',null);}}
 else if(kind==='journey'){const add=(label,ok)=>rows.push({label,ok:st?ok:null});add('就任済み・終了前',!!st&&st.appointed!==null&&!st.ending);add('該当出陣の提示中、または予定月以降（自由時間からは通常出陣）',!!st&&(st.pending?.type==='sortieOffer'&&st.pending.mode===id||!st.pending&&st.nextJourney!==null&&st.month>=Game.scheduledDue(st,'journey')||id==='normal'&&st.pending?.type==='day'));add('編成可能な刀あり（現在 '+(st?Game.ready(st).length:'—')+'振り）',!!st&&Game.ready(st).length>0);add('必要霊力 '+Game.spiritCost(id)+'（現在 '+(st?.spirit??'—')+'）'+(id==='important'?'・不足時補助あり':''),!!st&&(id==='important'||st.spirit>=Game.spiritCost(id)));}
 else{const desc={birth:'新規人生の開始時',scout:'就任前の専用判定・候補5振り',name:'就任時の辞令',initial:'就任時の初期刀選択',day:'就任後の自由時間予定月',anniversary:'就任周年の指定年',personal:'個別イベントの抽選・在籍条件',resonance:'恋刀の最終章読了後',ending:'到達条件は「エンディング到達条件・人生の記録」を参照',spiritWarning:'霊力35%以下・前回から6か月以上・近侍あり',outing:'自由時間・活動可能な同行刀・同月未外出',crisis:'結界異変・襲撃からの修復',first:'初期刀の選択または本丸の継承後'};rows=[{label:desc[key]||'専用の進行条件',ok:null}];}
 if(st&&kind==='event'&&devCurrentEvents().some(e=>e.id===id)&&!['health','crisis','illness','seasonalCold','managementWarning'].includes(id))rows.push({label:'通常抽選の候補判定（予定月・優先イベントは別）',ok:Game.eventEligible(st,devCurrentEvents().find(e=>e.id===id),Game.available(st))});if(kind==='personal'||key==='personal'){rows=[{label:'個別イベント未経験・信頼45以上・在籍24か月以上',ok:null}];const x=st?.swords.find(x=>x.id===id);if(x)rows.push({label:'現在：信頼'+x.trust+'／在籍'+(st.month-x.joined)+'か月／'+(x.personal?'経験済み':'未経験'),ok:!x.personal&&x.trust>=45&&st.month-x.joined>=24});}if(key==='spiritWarning'){rows=[{label:'近侍あり・霊力が上限の'+Math.round(CFG.ward.lowRatio*100)+'%以下・再発間隔'+CFG.ward.warningCooldown+'か月以上',ok:null}];if(st){rows.push({label:'近侍：'+(Game.get(Game.near(st))?.name||'なし'),ok:!!Game.near(st)},{label:'霊力 '+st.spirit+'/'+Game.maxSpirit(st),ok:st.spirit<=Game.maxSpirit(st)*CFG.ward.lowRatio},{label:'再発間隔',ok:st.lastSpiritWarning==null||st.month-st.lastSpiritWarning>=CFG.ward.warningCooldown});}}if(kind==='resonance'){rows=[{label:'成人後、今の人生で選んだ恋刀の全8章を読了。1〜6か月後、相手が本丸にいる時に発生。',ok:null}];}if(key==='anniversary'){rows=[{label:'就任後 '+CFG.anniversary.join('・')+'周年の未発生回',ok:null}];if(st&&st.appointed!==null){const due=CFG.anniversary.filter(y=>st.month-st.appointed>=y*12&&!st.done?.['ann'+y*12]);rows.push({label:'現在の未発生到達回：'+(due.join('・')||'なし'),ok:due.length>0});}}const review=kind==='event'?Quality.extraItems().find(x=>x.key===key):null;return `<div class="dev-field">${review?`<p>校正：${h(Quality.extraAssess(review).label)}</p>`:''}<small>発生条件${st?'（保存中の本編）':'（本編データなし）'}</small>${showRows(rows)}</div>`;
}
function devExtraReview(){const stats=Quality.extraSummary(),labels={approved:'校了',sourcePending:'本文確認済み・資料照合待ち',stale:'要再確認',unreviewed:'未確認／確認途中'};return Object.entries(stats).map(([kind,st])=>{const total=Object.values(st).reduce((a,b)=>a+b,0),items=Quality.extraItems().filter(x=>x.kind===kind);return `<div class="dev-field"><small>${kind==='loyal'?'忠臣本編':'共通イベント'}の校正台帳</small><p>校了 ${st.approved}/${total}（${(100*st.approved/Math.max(1,total)).toFixed(1)}%）</p>${Object.entries(st).map(([k,n])=>`<p>${h(labels[k])}：${n}</p>`).join('')}${devDetails('個別の確認状況',items.map(x=>{const a=Quality.extraAssess(x),name=(x.owner?Game.get(x.owner)?.name+'｜':'')+x.title;return `<div class="dev-filter-item" data-search="${h(name+' '+a.label)}"><strong>${h(name)}</strong><p>${h(a.label)}</p>${x.owner?btn('刀別資料へ','devProfile',x.owner,'wide'):btn('原稿・条件・実画面','devInspect',x.key,'wide')}</div>`}).join(''))}</div>`}).join('');}
let devReviewOrigin=false,devReviewQuery='';
function devAuthoredChats(id){return ['daily','consult'].map(topic=>{const pool=Game.authoredChatPool(id,topic);return `<h4>${topic==='daily'?'雑談':'運営相談'}（${pool.length}話）</h4>${pool.map((m,i)=>`<div class="dev-field dev-filter-item" data-search="${h(Game.get(id).name+' '+m.title+' '+(topic==='daily'?'雑談':'運営相談'))}"><strong>${h(m.title)}</strong><p class="hint">${m.requiresLoyal103?'忠臣成立後。':m.afterCook103?'「主のための料理」の翌月以降。':m.offDuty103?'近侍以外。':m.noCook103?'燭台切不在かつ二振り版の未読時。':m.calls103?'最初の選択肢で三度まで名前を呼べます。':''}活動可能な刀を指定して「話す」。雑談80％／運営相談20％の分類内抽選。直前の題材を回避（候補が1話の場合を除く）。</p>${devDetails('原稿・全分岐',`<p>${h(m.intro)}</p>${m.script?m.script.map(([i,text])=>i===null?`<p>${h(text)}</p>`:person(id,text)).join(''):person(id,m.voice)}${m.choices.map((t,j)=>`<p>${h(t)}</p>${person(id,m.replies[j])}<p>${h(m.outcomes[j])}</p>`).join('')}`)}${btn('会話を試遊','devRun','chat59:'+id+':'+topic+':'+i,'wide')}</div>`).join('')}`;}).join('');}
function devReviewExtras57(){return `<h4>自由会話（全${Game.chars().length}振り）</h4><p>「話す」の現役原稿。新しい日常短編を共用します。現役の二択原稿・運営相談は段階的な改稿対象です。</p>${Game.chars().map(c=>devDetails(c.name,devAuthoredChats(c.id))).join('')}${btn('出陣・遠征の札（全48枚）','devSection','field')}`;}
function devFieldCards(){
 return '<h3>出陣・遠征の札</h3><p>戦闘は1枚保証。積極策では残りの枠ごとに40％で追加戦闘を抽選（追加は1戦まで）。他の枠はハプニング・休憩・歴史改変から重複なく抽選。慎重策の休憩はほかの各種類の3倍の重み。刀の拾得は別枠です。</p><input id="devSearch" placeholder="番号・札名・刀剣男士">'+
 MISSION_CARDS.map(c=>{
 const cast=Object.keys(c.voices),pair=c.duo?[...new Set(c.duo.map(r=>r[0]))]:[];
 const showPair=pair.length||c.groupResult;
 return `<div class="dev-filter-item" data-group="${h(c.label)}" data-search="${h([String(c.n).padStart(2,'0'),c.title,c.label,...cast.concat(pair).map(id=>Game.get(id).name)].join(' '))}">${devDetails(String(c.n).padStart(2,'0')+'　'+c.label+' · '+c.title+'　'+(c.auto?'現地完結':'相談'),
 '<p>'+h(c.label)+([32,47,48].includes(c.n)?' ／ 最終札限定':'')+'</p>'+fieldScene(c,Object.entries(c.voices))+
 (pair.length?'<h4>掛け合い</h4>'+c.duo.map(([id,t])=>person(id,t)).join(''):'')+
 c.customChoices.map((o,i)=>`<p><strong>${h(o[0]||'結末')}</strong><br>${h(o[6])}</p>${c.groupResult&&!i?'<p>複数振り　'+h(c.groupResult)+'</p>':''}<p>帰還時　${h(c.recap[i]||c.recap[0])}</p>`).join('')+
 cast.map(id=>btn(Game.get(id).name+'で試遊','devRun','card57:'+c.id+':'+id,'wide')).join('')+(showPair?btn('二振りで試遊','devRun','card57:'+c.id+':pair','wide'):''))}</div>`;
 }).join('')+devDetails('帰り道の一振り　発見・顕現',fieldScene({description:DROP_FIND},Object.entries(DROP_LINES))+'<p>'+h(DROP_HOME)+'</p>'+Game.chars().map(c=>btn(c.name+'で拾得','devRun','drop85:'+c.id,'wide')).join(''));
}
function devReviewBatch(){return '<h3>第175版　忠臣の章</h3>'+Game.chars().map(c=>btn(c.name+' · '+Game.loyalCandidates(c.id)[0].series,'devProfileLoyal',c.id,'wide')).join('')+devReviewExtras57()+devPastRomance174()}
function devPastRomance174(){const ids=new Set(window.REVIEW_BATCH?.ids||[]);return `<h4>過去の恋刀確認分</h4>${Novel.ids.filter(id=>Novel.data[id].some(sc=>ids.has(sc.id))).map(id=>{const list=Novel.data[id].map((sc,i)=>({sc,i})).filter(x=>ids.has(x.sc.id));return `<h4>${h(Game.get(id).name)}（${list.length}話）</h4>${list.map(({sc,i})=>{const a=Quality.assess(id,sc);return `<div class="dev-filter-item dev-field" data-search="${h(Game.get(id).name+' '+sc.title+' '+a.label+' '+sc.id)}"><strong>${h(sc.title)}</strong><p>${h(a.label)} ／ ${sc.outcomes.length}分岐・読了 ／ ${h(sc.id)}</p>${devDetails('原稿・全分岐',`<p>${h(sc.intro)}</p>${novelDialogue(sc,id)}${sc.outcomes.map((o,j)=>`<h4>${h(o.label)}</h4>${novelOutcome(sc,id,j)}`).join('')}`)}${devReadingConditions(id,sc,i)}${btn('物語画面を試読','devReviewRead',id+':'+i,'wide')}</div>`}).join('')}`}).join('')}`}

function devReviewBack(){devReviewOrigin=false;novelView=null;debugSection='quality';developerMenu();const q=$('devSearch');if(q){q.value=devReviewQuery;q.oninput?.();}}
function devQuality(){const q=Quality.scan(),st=Quality.summary(),total=q.counts.stories,pc=n=>total?(100*n/total).toFixed(1):'0.0';const labels={approved:'最終校了',sourcePending:'本文確認済み・資料照合待ち',stale:'変更後・要再確認',unreviewed:'未確認／確認途中'};const extra=Quality.extraSummary(),all=Object.fromEntries(Object.keys(st).map(k=>[k,st[k]+extra.loyal[k]+extra.event[k]])),allTotal=Object.values(all).reduce((a,b)=>a+b,0);const byId=new Map();for(const [id,rows] of Object.entries(Novel.data))for(const sc of rows)byId.set(sc.id,{id,sc});const issue=r=>{const v=byId.get(r.id),name=v?Game.get(v.id)?.name+'｜'+v.sc.title:r.id;return `<div class="dev-filter-item" data-search="${h(name+' '+r.msg+' '+r.id)}"><strong>${h(name)}</strong><p>${h(r.msg)}</p>${v?btn('刀別資料へ','devProfile',v.id,'wide'):''}</div>`};return `<p class="hint">自動検査は構造と候補抽出です。本文の自然さ・公式資料の照合を保証しません。共通結末は不具合とは限りません。</p><div class="dev-field"><small>校正台帳（固定物語・忠臣本編・共通イベントのみ）</small><p>校了 ${all.approved}/${allTotal}（${(100*all.approved/Math.max(1,allTotal)).toFixed(1)}%）</p>${Object.entries(all).filter(([k])=>k!=='approved').map(([k,n])=>`<p>${h(labels[k])}：${n}</p>`).join('')}</div><div class="dev-field"><small>固定物語の校了台帳（公開用スナップショット）</small>${Object.entries(st).map(([k,n])=>`<p>${h(labels[k])}：${n}/${total}（${pc(n)}%）</p>`).join('')}<p>本文確認（資料照合待ちを含む）：${pc(st.approved+st.sourcePending)}%</p></div><div class="dev-field"><small>現行データの自動検査</small><p>刀剣 ${q.counts.characters}振り／固定物語 ${total}話／分岐・読了 ${q.counts.branches}件／忠臣 ${q.counts.loyal}話／成立後 ${q.counts.loyalAfter}話／共通イベント ${q.counts.events}件</p><p>構造エラー ${q.errors.length}件 ／ 要確認候補 ${q.warnings.length}件</p><p>恋刀ルート重要章の三択化：${Object.values(Novel.data).flat().filter(sc=>sc.kind==='milestone'&&sc.editorialAction&&sc.outcomes.length===3).length}/${Object.values(Novel.data).flat().filter(sc=>sc.kind==='milestone').length}話</p></div><label class="dev-search">校正対象・確認候補を検索<input id="devSearch" type="search" placeholder="人物・題名・校正状況・指摘内容" autocomplete="off"></label>${devExtraReview()}${devDetails('構造エラー '+q.errors.length+'件',q.errors.map(issue).join('')||'<p>なし</p>')}${devDetails('確認候補 '+q.warnings.length+'件',q.warnings.map(issue).join('')||'<p>なし</p>')}${devDetails('刀剣別の校正状況',Novel.ids.map(id=>{const a=Novel.data[id],n=a.filter(sc=>Quality.assess(id,sc).status==='approved').length;return btn(Game.get(id).name+'：校了 '+n+'/'+a.length,'devProfile',id,'wide')}).join(''))}`;}
function devReadingConditions(id,sc,i){const st=devState(),x=st?.swords?.find(x=>x.id===id),rule=Novel.readingRule(Math.max(1,sc.stage)),p=Novel.progress(id,st||{}),track=st?.readerTrack,rows=[];const add=(label,ok)=>rows.push(`<p>${ok==null?'－':ok?'✓':'未達'} ${h(label)}</p>`);add('本丸就任済み・18歳以上・終了前',st?st.phase==='honmaru'&&Number.isInteger(st.appointed)&&st.month>=216&&!st.ending:null);add('本編の保留イベントなし',st?!st.pending:null);add('在籍している刀',st?!!x:null);add('好感 '+rule[0]+'以上（現在 '+(x?.affection??'—')+'）',st?!!x&&x.affection>=rule[0]:null);add('信頼 '+rule[1]+'以上（現在 '+(x?.trust??'—')+'）',st?!!x&&x.trust>=rule[1]:null);add('在籍 '+rule[2]+'か月以上（現在 '+(x?st.month-x.joined:'—')+'）',st?!!x&&Number.isInteger(x.joined)&&st.month-x.joined>=rule[2]:null);add('この刀の読書枠を選択済み',st?track?.book===id&&track?.choices?.[id]==='book':null);add('通知予定月以降（予定 '+(track?.nextAt??0)+'）',st?st.month>=(track?.nextAt??0):null);add('次の未読章である（読了済みは再閲覧）',Novel.data[id].findIndex((_,j)=>!p.completed.includes(j))===i);return `<div class="dev-field"><small>本編の読書通知・章進行条件（優先通知は別途）</small>${rows.join('')}<p>校正：${h(Quality.assess(id,sc).label)}</p></div>`;}
function brief197(id,notes){
 const tips={
 veil:['恋刀本編を読了し、真名を伝える','贈り物を受け取り、約束を交わす','読了から5年・真名から1年・約束から2年','神縁90／好感95／信頼90以上＋行動条件3つ','年に一度の抽選後、誘いを受ける'],
 hundred:['恋刀本編読了から15年・60歳以上','近侍通算10年／好感100／信頼95以上','「最後の日まで一緒にいよう」を選ぶ','条件を保ち、寿命か病で最期を迎える'],
 age:['寿命を迎えた時に75歳以上','穏やかな人生では年齢を問わず寿命扱い'],
 illness:['通常設定のみ','75歳未満で寿命に達するか、体調悪化後の誕生月の判定で発生'],
 crisis:['通常設定で就任から1年以上','結界を突破されたら「皆と共に戦う」','防衛戦で運命の札を引く。防護力100では出ない'],
 escape:['襲撃時に「政府へ退避する」','退避を確定し、現世で余生を送る'],
 distrust:['通常設定で就任3年以上・所属5振り以上','不信が3振り以上かつ45％超・結束30以下','6・9か月目の進言を両方断り、12か月継続','監査通告が先なら謀反は進まない'],
 audit:['通常設定で就任3年以上・指摘2件以上','悪化6か月で要請、12か月で通告','18か月で立入監査。辞任せず続ける','24か月で最終審査。正解が3問以下で解任'],
 retire:['就任後「任意の節目で終了」→「円満引退」'],
 succession:['就任から満5年で選択可能','「任意の節目で終了」→「後任へ引き継ぐ」'],
 chapter:['就任後「任意の節目で終了」→「任意の区切り」']};
 return '<ol class="guide197">'+(tips[id]||notes).map(t=>'<li>'+h(t)+'</li>').join('')+'</ol>'+(notes.length&&tips[id]&&!['retire','succession','chapter','escape'].includes(id)?'<details><summary>詳しい数値・例外</summary><ul class="guide197">'+notes.flatMap(t=>t.split('。')).filter(Boolean).map(t=>'<li>'+h(t)+'</li>').join('')+'</ul></details>':'')
}
function endingGuide185(){
 const rows=[["veil", "神隠し", "18歳以上で恋刀本編8話を読了した相手が本丸で行動可能。神縁50・絆の条件1件で贈り物。贈り物から1年以上、神縁70・2件で約束。各段階の発生は条件達成から1〜12か月後。約束の3番目を選ぶと以降は発生しない。", "真名は就任後、回避を含め各振り生涯1回。偶発は就任年ごとに本丸で1抽選、前回イベントから5年以上、判明は最大2振り。継承5％・現代遠征2％・風邪の見舞い2％。機会がなかった年は11か月目に写真か荷物で1％。恋刀の自発告白はこの人数・間隔と別枠。18歳以上で本編読了から1年、好感90・信頼85以上なら年15％。偶発で回避した相手は自発告白もなし。", "最終条件は本編読了から5年、真名判明から1年、約束から2年、神縁90・好感95・信頼90以上。さらに会話24回・万屋と現代遠征計8回・連続近侍5年達成・誘い受諾4回・霊力供給受諾のうち3件。行動歴はその人生の累計。", "年1回、40歳未満5％、40代10％、50代15％、60代25％、70歳以上40％。近侍・神縁100・霊力供給受諾は各＋5、健康40以下＋10、余命3年以内＋20ポイント、上限80％。手を取ると失踪。本丸へ戻れば終了。迷った場合だけ3年後から再抽選、誘いは合計2回まで。任意終了時の割り込みなし。", "贈り物・約束で数える絆は連続近侍10年か通算20年で計1件、万屋・現代遠征計10回、霊力供給受諾、継承刀・初期刀・初鍛刀のいずれか、会話30回、誘いに5回応じることで各1件。人物別の状況は「神隠し・神縁」で確認。", "神縁は継承8・初期刀5・初鍛刀3のいずれかに、恋刀読了10、近侍通算1年ごと2、連続10年達成10、供給受諾15、手動行動と物語の選択分を加算。手動は会話＋1×3、当番＋1×2、万屋＋2×2、現代遠征＋3×2、誘い＋2×2、風邪＋2×1まで、年間合計上限8。贈り物は選択順に＋10／3／8、約束は＋10／5／0。"], ["age", "季節の向こうへ｜通常・寿命", "設定寿命で75歳以上、または平穏。60歳から5年ごとに健康90以上＋2年、75以上＋1年、40未満−1年、20未満−2年。最大100歳。"], ["illness", "残された日誌｜通常・病死", "通常・75歳未満で設定寿命到達、または就任1年以降に体調の警告を受け、誕生月に健康31〜40／21〜30／11〜20／1〜10／0で3／8／15／25／40％。"], ["crisis", "守り継ぐ場所｜本丸襲撃", "就任12か月以降、前回の異変から24か月以上。月次抽選で霊力D／C／B／A／S順に1.5／2.5／3.5／5／7％。健康35以下、結束40未満、安定度40未満、霊力25％以下、体力25以下が全体の30％以上の各条件につき＋1ポイント。", "結界修復100％、75％以上、50％以上、50％未満の順で突破5／10／25／55％。異変発生時の危険1項目につき＋5ポイント。突破後「皆と共に戦う」を選択。", "防護力＝戦闘開始時の健康・結束・安定度・残霊力％の平均＋審神者Lv÷3（加算最大10、合計最大100）。防護力100／80／60／40／20／0で運命の札の出現率0／1／5／12／25／40％。中間は比例配分。平穏設定では出現しない。"], ["escape", "帰らぬ本丸｜政府への退避", "本丸襲撃で「政府へ退避する」→「退避を決める」。全振りが破壊され、現世の余生が自動で進む。防衛戦・運命の札の抽選なし。"], ["distrust", "折れた忠義｜謀反", "通常設定・就任36か月以上・所属5振り以上。不信が全所属の45％超かつ3振り以上、結束30以下のまま12か月。3か月目に日誌、6・9か月目の進言は両方拒否。改善でリセット。", "在籍1年以上、信頼20以下かつ本人への手入れ放置・要請拒否・要休養での出撃履歴がある刀を集計。", "恋刀本編8話または忠臣6話読了、信頼70以上で救出。両方なら恋刀を優先。救出がなく、読了済みで本人への放置・拒否と信頼10以下が重なった場合、性格により「かつての誓い」。それ以外は「折れた忠義」。", "救出した刀のその後は、性格・分岐・体力・信頼で政府保護、消息不明、刀剣破壊に変化。裏コマンドの「すぐに試す」で全4種を確認できます。"], ["audit", "閉ざされた門｜政府による運営権の解除", "通常・就任3年以降。安定度30以下、霊力20％以下、資源30未満、直近3報告で2回以上見送り、直近5任務で3回以上失敗、直近3修復で2回以上50％未満のうち2項目で毎月＋1、改善で−2。", "3か月注意、6か月改善要請、12か月監査通告、18か月立入、24か月最終審査。5問中4問合格。先に謀反の進言を拒否した場合は監査停止。同月は監査通告を優先。"], ["retire", "受け継がれる春｜円満引退", "進行中のイベントを終え「任意の節目で終了」から「円満引退」を選ぶ。在任年数の制限なし。"], ["succession", "明日への継承｜後任への引き継ぎ", "在任満5年以降。「任意の節目で終了」から「後任へ引き継ぐ」を選ぶ。"], ["chapter", "巡り続ける季節｜任意の区切り", "進行中のイベントを終え「任意の節目で終了」から「任意の区切り」を選ぶ。在任年数の制限なし。"]];
 return '<details class="end185"><summary>エンディング到達条件・人生の記録</summary><p>各終幕で忠臣と七歳の思い出、達成率の表示を確認できます。</p><details><summary>解任時の別れ・恋刀'+Object.keys(VEIL).length+'振り</summary>'+Object.keys(VEIL).map(id=>btn(Game.get(id).name,'devRun','auditLove:'+id)).join('')+'</details><details><summary>百年の約束</summary>'+brief197('hundred',[springGuideText()])+''+btn('人生の記録を見る','devRun','ending:hundred','wide')+'</details>'+rows.map(([id,name,...notes])=>'<details><summary>'+h(name)+'</summary>'+brief197(id,notes)+btn(id==='veil'?'失踪記録を見る（大倶利伽羅）':['age','illness'].includes(id)?'最後の会話から試す':'人生の記録を見る','devRun',id==='veil'?'veil:ookurikara:3':'ending:'+id,'wide')+'</details>').join('')+'</details>'
}
const trialTeam=['ookurikara','hizen_tadahiro','jikkyuu_mitsutada'];
let trialLead=trialTeam[0];
function trialOrder(){return [trialLead,...trialTeam.filter(id=>id!==trialLead)]}
function trialControls(){return `<h3>試遊の設定　霊力 SS</h3><p>近侍・隊長を選択。人物や編成が決まっている場面は本編の指定を優先します。</p><div class="dev-nav">${trialTeam.map(id=>btn((trialLead===id?'✓ ':'')+Game.get(id).name,'trialLead',id,trialLead===id?'primary':'')).join('')}</div>${btn('実績全解除（確認用）','trialAchievements','','wide')}${btn('刀剣記録全解放（確認用）','trialEncounters','','wide')}`}
function developerMenu(){window.stopLab?.();devReviewOrigin=false;running=false;clearInterval(timer);devTrial=null;devInspectKey=null;devReturnProfile=false;let items=debugSection==='events'?[...CHILD_EVENTS.map(e=>({key:'child:'+e.id,title:e.title,group:'就任前'})),...devCurrentEvents().filter(e=>e.id!=='crisis').map(e=>({key:'event:'+e.id,title:e.title,group:e.reform?.branches?.length===0?'日誌':e.cast?.length>2?'三振り以上':e.cast?.length===2?'二振り':e.cast?.length===1?'一振り':'共通'})),...['name','initial','day','anniversary','personal','spiritWarning','outing'].map(x=>({key:x,title:({birth:'誕生',scout:'スカウト',inherit:'本丸継承',veil:'神隠し・神縁',name:'辞令',initial:'初期刀選択',day:'自由時間',anniversary:'周年',personal:'個別イベント',resonance:'霊力供給',ending:'エンディング',spiritWarning:'近侍の休養提案',outing:'外出'})[x]}))]:debugSection==='games'?[...PLAYABLE_MISSIONS.map(m=>({key:'mission:'+m.id,title:m.name})),{key:'crisis',title:'結界修復・紋様合わせ'},{key:'ward85',title:'結界維持と襲撃判定'},{key:'first',title:'鍛刀・長押し'},...Object.entries(JOURNEY_TYPES).map(([id,j])=>({key:'journey:'+id,title:j.name}))]:[];items=[...new Map(items.map(v=>[v.key,v])).values()];let content=debugSection==='field'?devFieldCards():debugSection==='home'?`<section class="stats194"><h3>プレイ集計</h3><div data-admin102 aria-live="polite"></div><small>プレイしたブラウザごとに1件。複数周でも同じブラウザなら1件です。試遊は除外。</small>${btn("再取得","refreshStats102","","wide")}</section>${trialControls()}<h3>開始地点と分岐</h3>





 <div class="dev-nav">${btn('誕生から','devRun','new')}${btn('就任後から','devRun','play')}</div>
 ${[
 ['出会いと絆',[['特殊な出会い','vList'],['スカウト','scout'],['本丸継承','inherit'],['霊力供給','resonance'],['真名・神隠し','veil'],['百年の約束','hundred']],'devInspect'],
 ['本丸の運営と監査',[['手入れの知らせ','mend189'],['療養','new191:bed'],['改善要請','new191:6'],['監査通告','new191:12'],['立入監査・長義','new191:18'],['立入監査・則宗','new191:nor'],['最終審査','new191:24']]],
 ['襲撃と結界',[['防衛と退避','raid'],['防護力の低い本丸','raidWeak'],...([0,60,100].map(n=>['結界再構築 '+n+'%','rebuild193:'+n]))]],
 ['防衛札を指定',Game.raidCardIds().map(id=>[Game.raidCardInfo(id).name,'raidCard:'+id])],
 ['本丸の不穏な兆し',[['手入れの願い','plea202:2'],['近侍からの進言','plea202:6'],['最後の進言','plea202:9']]],
 ['謀反の分岐',['折れた忠義','忠臣・最後の御奉公','恋刀・逃がした人','離反・かつての誓い'].map((n,i)=>[n,'mutiny:'+'ABCD'[i]])]
 ].map(([label,items,act])=>'<details class="shelf193"><summary>'+label+'</summary><div class="dev-nav">'+[...new Map(items.map(v=>[v[1],v])).values()].map(([l,k])=>btn(l,k==='veil'?'veilIndex100':act||'devRun',k)).join('')+'</div></details>').join('')}
 ${endingGuide185()}`:debugSection==='relationship'?`<h3>関係深化シナリオ</h3><p class="hint">人物を選択し、ルートごとに原稿と試遊を確認できます。短刀は忠臣のみ。名前か読みで絞り込めます。</p><label class="dev-search">人物を検索<input id="devSearch" type="search" placeholder="名前・読み仮名で絞り込み" autocomplete="off"></label><div class="dev-list dev-relationship-list">${Game.chars().map(c=>`<div class="dev-field dev-filter-item" data-search="${h(c.name+' '+(c.reading||''))}"><div class="row">${portrait(c.id)}<strong>${h(c.name)}</strong></div><div class="dev-nav">${btn('忠臣・6話','devRelationshipProfile',c.id+':loyal')}${Novel.data[c.id]?btn('恋刀・8話','devRelationshipProfile',c.id+':romance'):''}</div></div>`).join('')}</div>`:debugSection==='profiles'?`<label class="dev-search">刀剣男士を検索<input id="devSearch" type="search" placeholder="名前で絞り込み" autocomplete="off"></label><div class="dev-list">${Game.chars().map(c=>`<button class="dev-entry dev-filter-item" data-search="${h(c.name)}" data-act="devProfile" data-arg="${h(c.id)}">${portrait(c.id)}<span><strong>${h(c.name)}</strong><small>忠臣・${Novel.data[c.id]?'恋刀 '+Novel.data[c.id].length+'話':'通常交流'}</small></span></button>`).join('')}</div>`:debugSection==='quality'?` <details class="end185"><summary>人物別の原稿チェック</summary><small>主要な原稿の登録と分岐数を確認します。文章の監修・実際の発生確認は別途必要です。</small> ${rosterReview198().map(r=>'<p><b>'+h(r.name)+'</b>　'+(r.love?'恋刀・忠臣':'忠臣のみ')+'<br>'+h(r.issues.length?'要確認　'+r.issues.join('、'):'主要項目の不足なし')+'</p>').join('')}</details> <details class="end185"><summary>就任前の縁・登録確認（${bondReview198.links.length}組）</summary> <p>${bondReview198.warn.length?bondReview198.warn.map(h).join('<br>'):'全員に就任前の選択肢があります。'}</p> ${bondReview198.links.map(g=>'<p><b>'+h(g.name)+'</b>　'+g.ages.join('・')+'歳<br>'+h(g.people.join('、'))+'</p>').join('')}</details>${devQuality()}`:`<label class="dev-search">イベントを検索<input id="devSearch" type="search" placeholder="題名で絞り込み" autocomplete="off"></label><div class="dev-list">${items.map(x=>`<div class="dev-filter-item" data-group="${x.group||'その他'}" data-search="${h(x.title)}"><button class="dev-entry" data-act="devInspect" data-arg="${h(x.key)}"><strong>${h(x.title)}</strong><small>${h(x.group||"その他")}</small></button></div>`).join('')}</div>`;const groups=debugSection==='events'?['就任前','日誌','一振り','二振り','三振り以上','共通','その他']:debugSection==='field'?['ハプニング','ご飯・休憩','戦闘','歴史改変']:[];const filters=groups.length?'<select id="devGroup" aria-label="種類で絞り込む"><option value="">すべての種類</option>'+groups.map(g=>'<option>'+g+'</option>').join('')+'</select>':'';show('裏コマンド',`<p class="hint">試遊は本編に保存されません。</p>${debugSection==='home'&&['localhost','127.0.0.1'].includes(location.hostname)?btn('ローカル専用・自由会話試験','openLab','','wide'):''}${devNav()}${debugSection==="home"?btn("音源試聴　BGM・効果音","audio205","","wide")+btn("更新履歴","devHistory100","","wide"):""}${debugSection==='events'?devDetails('日常会話の目標比率・現在の候補',devDailyMix()):''}${debugSection==='games'?trialControls():''}${filters}${content}${btn('本編に戻る','devExit','','wide')}`,'dev');if(debugSection==='home')LifeStats.admin(body);let q=$('devSearch'),group=$('devGroup');const filter=()=>{const term=(q?.value||'').trim().normalize('NFKC');for(let e of body.querySelectorAll('.dev-filter-item'))e.hidden=!!(group?.value&&e.dataset.group!==group.value)||!(e.dataset.search||'').normalize('NFKC').includes(term)};if(q)q.oninput=filter;if(group)group.onchange=filter;}

let novelView=null, autoReading=false, replayBook=null;
function novelCatalogue(){show('恋刀の物語',`<div class="dev-list">${Novel.ids.map(id=>{const p=Novel.progress(id,s);return `<button class="dev-entry" data-act="novelOpen" data-arg="${h(id)}">${portrait(id)}<span><strong>${h(Game.get(id).name)}</strong><small>${p.completed.length}/${Novel.data[id].length}話 読了</small></span></button>`}).join('')}</div>`,'novel');modal.classList.add('novel-modal');body.scrollTop=0;}
function replayList(id){if(sandboxMode||!s?.swords.some(x=>x.id===id)||!Novel.data[id])return;replayBook=id;novelView=null;const p=Novel.progress(id,s);show(Game.get(id).name+'・読了済みの物語',`<p class="hint">再閲覧は読了記録や本編に影響しません。</p>${p.completed.slice().sort((a,b)=>a-b).map(i=>btn(Novel.data[id][i].title,'replayChapter',id+':'+i,'wide')).join('')}${btn('刀帳へ戻る','replayExit',id,'wide')}`,'replay');}
function novelChapters(id){const scenes=Novel.data[id];if(!scenes)return;let p=Novel.progress(id,s);show(Game.get(id).name+'・章一覧',`<div class="row">${btn(sandboxMode?'資料室へ':'物語一覧へ',sandboxMode?'devProfile':'novelCatalogue',id)}${btn('続きを読む','novelOpen',id,'primary')}</div>${[0,1,2,3,4].map(stage=>{const list=scenes.map((sc,i)=>({sc,i})).filter(x=>x.sc.stage===stage);return list.length?`<section class="novel-group"><h3>${['交流','好意','恋慕','恋刀','婚姻'][stage]}</h3><div class="dev-list">${list.map(({sc,i})=>btn(`${p.completed.includes(i)?'✓ ':''}${novelKind(sc)}｜${sc.title}`,'novelChapter',id+':'+i,'wide')).join('')}</div></section>`:''}).join('')}`,'novel');modal.classList.add('novel-modal');body.scrollTop=0;}
function novelDialogue(sc,id){return sc.dialogue.map(([speaker,t])=>speaker==='k'?person(id,t):speaker==='n'?`<p>${h(t)}</p>`:`<div class="player-reply">${h(Novel.quoteSaniwa(t))}</div>`).join('');}
const novelKind=sc=>sc.kind==='milestone'?'重要章':sc.kind==='variant'?'補章':'交流章';
function novelOutcome(sc,id,j){const o=Novel.outcome(sc,j),paragraphs=t=>(t||'').split(/\n+/).filter(Boolean).map(t=>`<p>${h(t)}</p>`).join('');return paragraphs(o.before)+(o.dialogue?.length?novelDialogue({dialogue:o.dialogue},id):'')+paragraphs(o.text)+(!sandboxMode&&sc.kind==='milestone'?'':(o.reference?.text?`<details class="bond-recap" open><summary>${h(o.reference.title)}</summary>${paragraphs(o.reference.text)}</details>`:'')+(()=>{const refs=(o.references||[]).filter(r=>r.text);const notes=refs.filter(r=>/刀の心に残ったこと|審神者の心に残ったこと|審神者の視点|刀の視点|彼女の心に残ったこと|彼女の視点/.test(r.title));return (notes.length?`<details class="bond-recap"><summary>場面の補足</summary>${notes.map(r=>paragraphs(r.text)).join('')}</details>`:'')+refs.filter(r=>!notes.includes(r)).map(r=>`<details class="bond-recap"><summary>${h(r.title)}</summary>${paragraphs(r.text)}</details>`).join('');})());}
function novelPage(id,i,focus=-1){const scenes=Novel.data[id],sc=scenes?.[i];if(!sc)return;novelView={id,i,focus};let p=Novel.progress(id,s);if(!sandboxMode&&!replayBook){p.chapter=i;p.focus=focus;if(focus>=0&&!p.completed.includes(i))p.completed.push(i);Novel.store(id,p,s);save()}const result=focus>=0,labels=sc.outcomes.map(o=>o.label);const opening=`<p>${h(sc.intro)}</p>${novelDialogue(sc,id)}`;const text=opening+(result?'<section class="followup" data-follow>'+`${sc.fixedReading?'':`<p class="novel-selected">${sc.editorialAction?'審神者の行動：':'→ '}${h(labels[focus])}</p>`}${novelOutcome(sc,id,focus)}</section>`:'');let controls=result?btn(sandboxMode&&devReviewOrigin?'校正一覧へ戻る':'閉じる','novelFinish','','primary wide'):labels.map((x,j)=>btn(x,'novelFocus',String(j),'choice wide')).join('');show(sc.title,`<div class="novel-heading"><small>恋刀ルート · ${h(Game.get(id).name)} · ${h(sc.chapter.replace(/・補章$/,''))} · ${novelKind(sc)}</small></div><article class="novel-paper">${text}</article><div class="novel-controls">${controls}${result?'':autoReading?'':btn(sandboxMode?(devReviewOrigin?'校正一覧へ戻る':'資料室へ'):'章一覧',sandboxMode?(devReviewOrigin?'devReviewBack':'devProfileRomance'):replayBook?'replayList':'novelChapters',id,'ghost wide')}</div>`,'novel');modal.classList.add('novel-modal');if(result)close.hidden=true;body.scrollTop=0;if(result)revealFollowup();}
function novelFinish(){if(!novelView||novelView.focus<0)return;const {id,i}=novelView;if(replayBook){replayList(id);return;}if(sandboxMode){if(devReviewOrigin)devReviewBack();else devProfile(id,'romance');return;}let p=Novel.progress(id,s);if(!p.completed.includes(i))p.completed.push(i);p.chapter=Math.min(i+1,Novel.data[id].length-1);p.focus=-1;Novel.store(id,p,s);Game.rememberGoal(s);save();const unlocked=Save.updateReadingAchievements();if(titleScreen)render();autoReading=false;novelView=null;hide();render();if(unlocked.length)toast('実績解除：'+unlocked.map(x=>x.title).join('、'));}
function devRomance(id){let scenes=Novel.data[id];if(!scenes)return '<p class="hint">この刀には恋刀の物語はありません。忠臣の項目を確認できます。</p>';return `${btn('物語選択画面を確認','devReadingChoice',id,'wide')}<p>全${scenes.length}話</p>${[0,1,2,3,4].map(stage=>{const list=scenes.map((sc,i)=>({sc,i})).filter(x=>x.sc.stage===stage);return list.length?`<h3>${['交流','好意','恋慕','恋刀','婚姻'][stage]}</h3>${list.map(({sc,i})=>devDetails(`${novelKind(sc)}｜${sc.title}｜${Quality.assess(id,sc).label}`,`${devReadingConditions(id,sc,i)}<p>${h(sc.intro)}</p>${novelDialogue(sc,id)}${(sc.outcomes.map(o=>o.label)).map((label,j)=>`<h4>${h(label)}</h4>${novelOutcome(sc,id,j)}`).join('')}<small>思い出：${h(sc.memory)}</small>${btn('物語画面を確認','novelChapter',id+':'+i,'wide')}`)).join('')}`:''}).join('')}`;}
function devVoiceRows(c,k,v){const st=devState(),x=st?.swords?.find(x=>x.id===c.id),active=!!st&&Game.available(st).some(y=>y.id===c.id);const seasonNames=['春','夏','秋','冬'];return v.map((t,i)=>{let label='候補 '+(i+1)+'／'+(v.length),ok=null;if(k==='season'){label=seasonNames[i]||label;ok=st?Game.season(st)===i:null;}else if(k==='journeyCare'){label=['休養の提案','話を聞く','成果を確認'][i]||label;}else if(k==='nearDay'||k==='anniversary'||k==='manage'){label+='・近侍の専用場面';ok=st?Game.near(st)===c.id:null;}else if(k==='scout'){label='就任前の候補・辞令前のスカウト';ok=st?st.appointed===null&&!!c.scoutEnabled:null;}else if(k==='summon'){label='顕現時（未在籍の判定とは別）';}else if(k==='daily'){label+='・日常台詞の候補';ok=st?active:null;}return `<div class="dev-field"><small>${h(label)}${ok==null?'（専用場面・抽選による）':ok?'・条件の一部達成':'・条件の一部未達'}</small>${person(c.id,t)}</div>`;}).join('');}
function devActiveVoices(c){const st=devState(),x=st?.swords.find(x=>x.id===c.id);const hidden=new Set([...(VISITORS[c.id]?['reunion','summon']:[]),'ending','manage','managementWarning','childhoodEcho','chatReply','chatEnd','chatClose','pairReply','pairOpen','pairAnswer','replyLow','replyHigh','followLow','followHigh']);const rules={reunion:'前世から縁があり、今回のスカウト担当とは異なる刀の顕現時',summon:'顕現時',first:'初鍛刀時',scout:'就任前のスカウト対象のみ',season:'季節に応じた会話',journeyBefore:'出陣・調査の開始時',journeyReturn:'出陣・遠征からの帰還時（途中帰還を含む）',journeyCare:'帰還後の選択に応じる',nearDay:'自由時間開始時の近侍',trust:'信頼度の高い刀との会話',daily:'通常の会話',long:'長期在籍時の会話',elder:'高齢期の会話'};const activeKeys=new Set(['summon','first','daily','trust','long','elder','reunion','task','care','ending','season','scout','nearDay','anniversary','manage','journeyBefore','journeyReturn','journeyCare','petalsOpen','petalsReply']);const base=Object.entries(c.dialogue).filter(([k,v])=>activeKeys.has(k)&&!hidden.has(k)&&Array.isArray(v)&&v.length&&(k!=='scout'||c.scoutEnabled)&&(k!=='first'||c.initial));let html=base.map(([k,v])=>devDetails(devLabel(k),`<p class="hint">${h(rules[k]||'対応する通常イベント・専用場面で使用')}</p><p>${x?'在籍・好感 '+x.affection+'／信頼 '+x.trust+'／状態 '+h(x.status):'本編では未在籍またはデータなし'}</p>${devVoiceRows(c,k,v)}`)).join('');return html+devDetails('話す：現役の人物別会話',devAuthoredChats(c.id))+devDetails('万屋・現代遠征・内番',`<p>活動可能な刀。外出は同月未外出。</p>${['outing','garden','tidy'].map(cat=>devDetails(({chat:'会話',outing:'外出',garden:'馬当番',tidy:'畑仕事'})[cat],DAILY1111[cat].map((a,i)=>{const key='mini:'+c.id+':'+cat+':'+i,n=devMakeState(key)?.pending?.mini,hi=devMakeState(key+':high')?.pending?.mini;if(!n)return '';const format=m=>`<p>${h(m.intro)}</p>${person(c.id,m.voice)}${m.choices.map((v,j)=>`<h4>行動 ${j+1}：${h(v)}</h4>${m.replyScripts?.[j]?.[0]?.[0]===null?'<p>'+h(m.replies[j])+'</p>':person(c.id,m.replies[j])}<p>${h(m.outcomes[j])}</p>`).join('')}`;if(!hi||format(hi)===format(n))return devDetails(n.title,format(n)+btn("実画面","devRun",key,"wide"));return devDetails(n.title,devDetails('通常の原稿',format(n))+devDetails('親密時の原稿',hi?format(hi):'<p>なし</p>')+btn('実画面（通常）','devRun',key,'wide')+btn('実画面（親密）','devRun',key+':high','wide'));}).join(''))).join('')}`);}
function devRelationConditions(id,progress){const st=devState(),x=st?.swords.find(x=>x.id===id),r=x?.relationship,rows=[];const add=(label,ok)=>rows.push(`<p>${!st?'－':ok?'✓':'未達'} ${h(label)}</p>`);add('活動可能な刀が在籍',!!x&&Game.available(st).some(y=>y.id===id));add('この人生で恋刀の物語の対象に選ばれていない',!!st&&!Game.loyalHidden(st,id));const tier=Math.min(2,Math.floor(progress/2)),c=CFG.relationship.loyal,months=Math.max(6,c.months[tier]+Game.get(id).relationship.pace),cd=progress>=6?CFG.relationship.afterCooldown:CFG.relationship.cooldown;add('好感 '+c.affection[tier]+'以上（現在 '+(x?.affection??'—')+'）',!!x&&x.affection>=c.affection[tier]);add('信頼 '+c.trust[tier]+'以上（現在 '+(x?.trust??'—')+'）',!!x&&x.trust>=c.trust[tier]);add('在籍 '+months+'か月以上（現在 '+(x?st.month-x.joined:'—')+'）',!!x&&st.month-x.joined>=months);add('前回から '+cd+'か月以上',!!x&&(r?.last==null||st.month-r.last>=cd));add('忠臣進行 '+progress+'（現在 '+(r?.chapter174??'—')+'）・段階専用の固定順',!!x&&(r?.chapter174??0)===progress&&(progress===0||r?.route==='loyal'));if(st&&x){const actual=Game.relationshipEvent(st,x);rows.push(`<p>判定関数の結果：${h(actual||'発生候補なし')}（進行・予約・他イベント優先は別途）</p>`);}return `<div class="dev-field"><small>本編での発生条件・達成状況</small>${rows.join('')}</div>`;}
function devDailyPreview(id,key,choice=-1){if(!sandboxMode)return;const pack=window.RELATION_DAILY_EDITORIAL;const v=pack?.variants?.find(x=>x.character===id&&x.template_id===key&&x.route==='loyal');const t=pack?.templates?.find(x=>x.id===key);if(!v||!t)return;const valid=Number.isInteger(choice)&&choice>=0&&choice<v.branches.length;const base=id+':'+key;const result=valid?v.branches[choice]:null;show('日常会話・独立試読',`<p class="hint">${h(t.stage)}：${h(v.title||t.title)} ／ 編集用・本編保存に影響しません</p><p>${h(v.intro)}</p>${person(id,v.line)}${result?`<h4>${h(result.choice)}</h4>${person(id,result.reply)}<p>${h(result.outcome)}</p>${btn('選択肢へ戻る','devDailyPreview',base,'wide')}`:v.branches.map((b,i)=>btn(b.choice,'devDailyPreview',base+':'+i,'wide')).join('')}${btn('資料室へ戻る','devProfileLoyal',id,'wide')}`,'dev');body.scrollTop=0;}
function devLoyalDailyDrafts(id){const pack=window.RELATION_DAILY_EDITORIAL||{templates:[],variants:[]};const rows=pack.variants.filter(v=>v.character===id&&v.route==='loyal'&&['approved','integrated'].includes(v.status));const byId=new Map(pack.templates.map(t=>[t.id,t]));return `<h3>忠臣ルートの日常会話（${rows.length}件）</h3><p class="hint">関係の段階に応じて「話す」で発生します。ここでの試読は本編に影響しません。</p>`+(rows.map(v=>{const t=byId.get(v.template_id);return devDetails(`${t?.stage||''}：${v.title||t?.title||v.template_id} ［${v.status==='approved'?'校了':'収録'}］`,`<p>${h(v.intro)}</p>${person(id,v.line)}${v.branches.map((b,i)=>`<h4>${i+1}. ${h(b.choice)}</h4>${person(id,b.reply)}<p>${h(b.outcome)}</p>`).join('')}<p class="hint">上位段階での再利用：${t?.lower_stage_reuse_candidate&&v.reuse_at_higher_stage?'候補（成立条件に従う）':'不可'}</p>${btn('三択で独立試読','devDailyPreview',id+':'+v.template_id,'wide')}`);}).join('')||'<p>この刀剣男士の通常会話は日常会話の欄で確認できます。</p>');}
function devApprovedRomanceDaily(id){const pack=window.RELATION_DAILY_EDITORIAL;const rows=pack?.variants?.filter(v=>v.character===id&&v.route==='novel'&&['integrated','approved'].includes(v.status))||[];if(!rows.length)return '';return `<h3>関係深化日常・収録${rows.length}話</h3>`+rows.map(v=>{const t=pack.templates.find(t=>t.id===v.template_id);return devDetails(`${t.stage}：${v.title??t.title}`,`<p>${h(v.intro)}</p>${person(id,v.line)}${v.branches.map(b=>`<h4>${h(b.choice)}</h4>${person(id,b.reply)}<p>${h(b.outcome)}</p>`).join('')}`)}).join('');}
function devProfile(id,category=devProfileTab){if(!sandboxMode)return;devReviewOrigin=false;devTrial=null;devInspectKey=null;novelView=null;let c=Game.get(id);if(!c)return;devProfileId=id;devProfileTab=Object.hasOwn(devTabs,category)?category:'overview';devReturnProfile=true;running=false;clearInterval(timer);let detail='';if(devProfileTab==='overview'){detail=`<div class="row">${portrait(id)}<div class="grow"><h3>${h(c.name)}</h3><p>${h(c.type)} · ${h(c.tone||'')}</p></div></div><p>一人称：${h(c.firstPerson)} ／ 呼称：${h(c.masterAddress)}</p><p class="muted">${h(c.reviewStatus||'')}</p>${devDetails('人物設定・参照資料',devReadable({traits:c.traits,avoid:c.avoid,groups:c.groups,relations:c.relations,sources:c.sources}))}${devDetails('刀同士の関係（本編状態）',devState()?.swords?.some(x=>x.id===id)?Game.active(devState()).filter(y=>y.id!==id).map(y=>`<p>${h(Game.get(y.id).name)}：${Game.pairValue(devState(),id,y.id)}</p>`).join('')||'<p>対象なし</p>':'<p>在籍なし</p>')}${btn('物語選択画面を確認','devReadingChoice',id,'wide')}<div class="dev-home">${Object.entries(devTabs).filter(([k])=>k!=='overview'&&(k!=='romance'||Novel.data[id])).map(([k,n])=>btn(n+(k==='romance'?`（${Novel.data[id]?.length||0}話）`:''),'devProfileTab',k,'wide')).join('')}</div>`}else if(devProfileTab==='romance'){detail=devRomance(id)+devApprovedRomanceDaily(id)}else if(devProfileTab==='dialogue'){detail=devActiveVoices(c)}else if(devProfileTab==='daily'){detail=devDetails(c.event.title,devConditions('personal:'+id)+'<p>'+h(c.event.intro)+'</p>'+person(c.id,c.event.line)+c.event.choices.map((v,i)=>player194(v)+person(c.id,c.scenes.personal[i])).join('')+btn('実画面','devRun','personal:'+id,'wide'))+devCurrentEvents().filter(e=>e.sharedVoices?.[id]).map(e=>devDetails('共通会話：'+e.title,devEventText('event:'+e.id+':'+id+':solo')+devConditions('event:'+e.id)+btn('配役と試遊','devInspect','event:'+e.id+':'+id+':solo','wide'))).join('')+devDetails('刀剣男士からの誘い',`<p>通常は前の誘いから12か月以上。交流目標の相手（未指定なら近侍）の半年間の好感・信頼の伸びが合計5未満なら、最短8か月。近侍の自動加点は除きます。近侍やよく話す相手ほど来やすく、穏やかに断っても不利益はありません。突き放すと信頼−5、好感−2、結束−2。不信の判定対象になります。</p>${['食事','休憩','万屋','趣味','相談','特別'].map((t,i)=>btn(t,'devRun','invite:'+id+':'+i,'choice')).join('')}`)+devDetails('近侍の節目・縁のきっかけ',`<p>近侍は通算年数で各1回。物語が始まっていない場合は就任2年・5年にも声を掛ける機会があります。</p>${[1,3,5,10,20,30].map(y=>btn('近侍 '+y+'年','devRun','invite:'+id+':n'+y,'choice')).join('')}${[2,5].map(y=>btn('就任 '+y+'年','devRun','invite:'+id+':r'+y,'choice')).join('')}`)+devDetails('休養の提案',devConditions('spiritWarning')+devReadable(c.spiritCare)+btn('実画面','devRun','care:'+id,'wide'))}else if(devProfileTab==='loyal'){detail='<h3>'+h(Game.loyalCandidates(id)[0].series)+'</h3>'+Game.loyalCandidates(id).map((q,i)=>devDetails('第'+(i+1)+'話　'+q.stage+' · '+q.title,devRelationConditions(id,i)+loyalPage(id,q)+q.choices.map((v,j)=>player194(v)+loyalText(id,q.replies[j])).join('')+(q.end?loyalText(id,q.end):'')+(i===5?q.ep.map((t,k)=>'<h4>第3話 '+ 'ABC'[k]+' の後日談</h4>'+loyalText(id,t)+btn('第3話 '+ 'ABC'[k]+' で試遊','devRun','relation:'+id+':loyal:5:'+k,'wide')).join(''):btn('独立試遊','devRun','relation:'+id+':loyal:'+i,'wide')))).join('')+devLoyalDailyDrafts(id)
}else if(devProfileTab==='groups'){detail=DIARY1113.filter(r=>r[1]===id||r[2]===id).map(r=>devDetails('日誌・'+r[0],'<p style="white-space:pre-line">'+h(r[3])+'</p>')).join('')+devCurrentEvents().filter(e=>e.groupScene&&e.cast?.length>1&&e.cast.includes(id)).map(e=>devDetails(e.title,devEventText('event:'+e.id)+devConditions('event:'+e.id)+btn('試遊','devRun','event:'+e.id,'wide'))).join('')||'<p>固有の組み合わせは未収録です。</p>'}show(c.name+'・資料室',`<div class="dev-profile-top">${btn(debugSection==='relationship'?'関係深化一覧へ':'刀剣一覧へ','devSection',debugSection==='relationship'?'relationship':'profiles')}${btn('メニューへ','devSection','home')}</div><label>刀剣男士<select id="devProfileSelect">${Game.chars().map(x=>`<option value="${h(x.id)}" ${x.id===id?'selected':''}>${h(x.name)}</option>`).join('')}</select></label><div class="dev-nav profile-tabs">${Object.entries(devTabs).filter(([k])=>k!=='romance'||Novel.data[id]).map(([k,n])=>btn(n,'devProfileTab',k,devProfileTab===k?'selected':'')).join('')}</div>${detail}`,'dev');body.scrollTop=0;$('devProfileSelect').onchange=e=>devProfile(e.target.value,devProfileTab)}
function allDialogue(){if(!sandboxMode)return;show('全会話・キャラクターデータ',Game.chars().map(c=>devDetails(c.name,devActiveVoices(c))).join('')+btn('裏コマンドへ','devMenu','','wide'),'dev');}
function devMakeState(key){
 const t=makeTrialState(key);
 if(t&&key!=='supplySS'){
  const full=t.spirit===Game.maxSpirit(t);
  t.rank=5;t.birthRank=5;
  if(full)t.spirit=Game.maxSpirit(t)
 }
 return t
}
function makeTrialState(key){
 if(key.startsWith('genji:')){
 const n=+key.split(':')[1],t=devMakeState('play'),id=n%2?'higekiri':'hizamaru',other=twin12[id].other;t.pending=null;t.ending=null;t.groupBondHistory=[{event:'history4',group:'heian'}];t.k104={post:2,fights:3,declines:0};t.swords=t.swords.filter(x=>!twin12[x.id]);t.near=t.swords[0].id
 if(!n)Game.kOpen(t,'K01')
 else{
 const add=id=>t.swords.push({...t.swords[0],id,joined:t.month-190,status:'通常',relationship:{route:'loyal',progress:6},trust:100,affection:100})
 add(id);Object.assign(t.k104,{first:id,report:true,talk:true})
 if(n<=2)Game.kOpen(t,'K04')
 else if(n===5){add(other);t.k104.second=other;Game.kOpen(t,'K08')}
 else {add(other);t.near=id;t.readerTrack={book:id,choices:{[id]:'book',[other]:'loyal'}};t.readingRecords={[id]:{modalVersion:5,completed:[0,1,2,3,4,5,6,7]}};t.month=720;t.ageEnd=1050;t.veilClosed=false;t.nameHistory={[id]:{known:true,at:650}};let x=t.swords.find(x=>x.id===id);x.veil={months:180,points:90,talk:30,trips:10,invites:6,stage:2,chain:120,ten:true,loveAt:500,promiseAt:670,promiseAnswer:0};t.pending={type:'twin12',manual:true,who:id,other,cut:true}}
 }return t}
if(key.startsWith('visit:'))return visitPreview(key);
 if(key==='first'){const t=trialArrival('heir:'+trialLead);for(const i of [3,0,4])Game.resolve(t,i);return t}
 if(key==='supplySS'){const t=devMakeState('resonance:'+trialLead+':0');t.birthRank=t.rank=4;t.spirit=115;return t}
 if(key.startsWith('rebuild193:')){const t=devMakeState('play');t.spirit=Math.floor(Game.maxSpirit(t)*Number(key.split(':')[1])/100);t.pending={type:'crisis',attack:true,puzzle:{kind:'defense',stage:'cleared'}};Game.raidRebuild(t);return t}
 if(key==='ending:kamikakushi')return trialVeil('veil:ookurikara:3');
 if(key==='ending:hundred'){const t=springTrial('spring:ookurikara:2');Game.chooseLast(t,'ookurikara');Game.chooseLast(t,2);Game.chooseLast(t,'end');return t}
 if(key.startsWith('auditLove:')){
 const t=devMakeState('new191:24'),id=key.split(':')[1],x=t.swords.find(x=>x.id===id)||t.swords[0];x.id=id;t.near=id;t.initial=t.swords[0].id;t.readerTrack={book:id,choices:{[id]:'book'}};t.readingRecords={[id]:{...Novel.progress(id,t),completed:[0,1,2,3,4,5,6,7]}};t.pending.score=2;t.pending.stage=25;Game.chooseAudit(t,0);return t}
 if(key.startsWith('new191:')||key==='ending:audit'){
  const k=key.split(':')[1]||'audit',t=devMakeState(key.startsWith('new191:')?'play':'base');t.pending=null;t.settings.peaceful=false;t.appointed=240;t.month=600;t.ageEnd=1056;t.promoted=true;
  if(k==='age'||k==='illness'){if(k==='age')t.month=960;Game.finish(t,k)}
  else if(k==='bed'){t.health=12;Game.vital191(t)}
  else{t.stability=15;t.resources=10;t.audit191=+k-1||23;t.inspector191=+k===12?null:k==='nor'?'ichimonji_norimune':'yamanbagiri_chougi';if(k==='nor')t.audit191=17;Game.audit191(t);if(k==='audit'){let q=t.pending.puzzle;q.answers=q.target.slice(1).concat(q.target[0]);Game.chooseAudit(t,0);Game.chooseAudit(t,0);Game.chooseAudit(t,0);for(let j=0;j<6;j++)Game.exile189(t)}}
  return t
 }
if(key.startsWith('plea202:')){
 const stage=+key.split(':')[1],t=devMakeState('play');t.pending=null;t.settings.peaceful=false;t.month=396;t.appointed=240;t.ageEnd=960;
 const ids=['heshikiri_hasebe','ookurikara','kasen_kanesada','kashuu_kiyomitsu','tsurumaru_kuninaga','sasanuki'];
 t.swords=ids.map((id,i)=>({...t.swords[0],id,role:i?'所属':'近侍',joined:245,trust:i>=2&&stage!==2?5:96,fatigue:i===2&&stage===2?90:0,status:'通常',personal190:i>=2&&stage!==2,redAt:i===2&&stage===2?t.month-2:null}));
 t.unity=stage===2?60:20;t.near=ids[0];t.initial=ids[3];t.first190=stage===9;t.revolt190=stage===2?0:stage;
 t.pending={type:'appeal190',stage,who:stage===2?ids[2]:t.near,manual:true,text:Game.appealText202(stage,ids[2],2)};return t
}
if(key.startsWith('mutiny:'))return demo190(key.split(':')[1]);if(key==='ending:distrust'){let t=demo190('A');Game.close190(t);return t}
 if(key==='ending:escape'){let t=devMakeState('raid');if(!Game.flee189(t))return null;for(let i=0;i<8;i++)Game.exile189(t);return t}
 if(key==='mend189'){const t=devMakeState('play');t.pending=null;Game.active(t).slice(0,3).forEach((x,i)=>x.fatigue=[85,65,50][i]);Game.alert189(t);return t}
if(key.startsWith('spring:'))return springTrial(key);
 if(key.startsWith('trueName:')){
   const [,who,scene]=key.split(':');if(!Game.nameScenes209(who).includes(scene))return null;const t=devMakeState('play');
   if(!Game.active(t).some(x=>x.id===who))Game.summon(t,who,'試験顕現');
   t.pending={type:'trueName',who,scene,manual:true};return t;
 }
 if(key.startsWith('veil:'))return trialVeil(key);if(/^(heir:|meet:|offerHeir$)/.test(key))return trialArrival(key);let s=Game.create('試験本丸',{},123,{peaceful:true});if(key!=='new'&&key!=='birth'){s.month=20*12;s.rank=s.birthRank=5;s.rankKnown=true;s.pending={type:'initial'};Game.chooseInitial(s,'kashuu_kiyomitsu');Game.completeForge(s);s.experience=30;s.resources=2000;s.tickets=3;s.offers=[];s.missionNotice=null;
 if(/^(play|day|anniversary|outing|mission|journey|crisis|raid|raidWeak|raidCard|ward85|spiritWarning)(:|$)/.test(key)){
  for(const id of trialOrder())if(!s.swords.some(x=>x.id===id))Game.summon(s,id,'試験顕現');
  const order=trialOrder();s.swords.sort((a,b)=>(order.indexOf(a.id)<0?9:order.indexOf(a.id))-(order.indexOf(b.id)<0?9:order.indexOf(b.id)));Game.setNear(s,trialLead);Game.rememberTeam(s,'normal',null,trialOrder())
 }
 let who=Game.near(s),other=Game.active(s).find(x=>x.id!==who)?.id;let [kind,id,actor,second]=key.split(':');const summon=id=>{if(id&&!Game.active(s).some(x=>x.id===id))Game.summon(s,id,'試験顕現');};s.spirit=Game.maxSpirit(s);if(kind==='chat59'){summon(id);s.pending=null;const m=Game.authoredChatPool(id,actor)[+second];if(!m)return null;Game.beginMini(s,id,'chat',actor,m);}else if(kind==='card57'){const c=MISSION_CARDS.find(x=>x.id===id&&x.authored);if(!c)return null;const members=Object.keys(c.voices||{}),team=actor==='pair'?(c.duo?[...new Set(c.duo.map(r=>r[0]))]:members.slice(0,2)):[members.includes(actor)?actor:members[0]||who];team.forEach(summon);s.pending={type:'sortieOffer',mode:'normal'};if(!Game.startJourney(s,'normal',team))return null;s.pending.game.deck=[{...c}];s.pending.scenes=[c.id];s.pending.preview=true;Game.journeyAdvance(s);}else if(kind==='loyalVariant'){let [,id,stage,variant]=key.split(':');if(!Game.active(s).some(x=>x.id===id))Game.summon(s,id,'試験顕現');let x=s.swords.find(x=>x.id===id),r=Game.relation(x);x.joined=s.month-120;x.affection=x.trust=100;r.route=+stage===0?null:'loyal';r.progress=+stage;let rest=[0,1,2].filter(i=>i!==+variant);rest.splice(+stage/2,0,+variant);r.sceneOrder=rest;s.pending=null;Game.beginRelationship(s,id)}else if(kind==='relation'){let [,id,r,i]=key.split(':');if(!Game.active(s).some(x=>x.id===id))Game.summon(s,id,'試験顕現');let x=s.swords.find(x=>x.id===id);x.joined=s.month-120;x.affection=x.trust=100;x.relationship.route=+i===0?null:r;x.relationship.progress=2*Math.floor(+i/2);x.relationship.chapter174=+i;x.relationship.answers174=[];if(+i>2)x.relationship.answers174[2]=Number(key.split(':')[4]||0);s.pending=null;Game.beginRelationship(s,id)}else if(kind==='mini'){let [,id,cat,slot]=key.split(':');if(!Game.active(s).some(x=>x.id===id))Game.summon(s,id,'試験顕現');let x=s.swords.find(x=>x.id===id);x.lastOuting=null;if(key.split(':')[4]==='high'){x.affection=90;x.trust=90;}else{x.affection=20;x.trust=20;}x.miniSeen={[cat]:DAILY1111[cat].map((_,i)=>i).filter(i=>i!==+slot)};s.pending={type:'day'};if(cat==='outing')Game.beginOuting(s,id,2);else Game.duty(s,id,cat)}else if(key==='spiritWarning'){s.spirit=10;s.pending=null;Game.warning(s)}else if(key==='outing'){s.pending={type:'day'};Game.beginOuting(s,who,2)}else if(kind==='event'){let e=devCurrentEvents().find(e=>e.id===id);if(!e)return null;if(e.groupScene&&e.cast?.length===1){const only=e.cast[0];s=Game.create('試験本丸',{},123,{peaceful:true});s.month=240;s.rankKnown=true;s.pending={type:'initial'};if(Game.get(only).initial){Game.chooseInitial(s,only);}else{Game.chooseInitial(s,'kashuu_kiyomitsu');s.swords=[];s.near=null;s.initial=null;s.logs=[];s.memories=[];if(!Game.summon(s,only,'試験顕現'))return null;}s.pending=null;who=only;other=null;Game.beginEvent(s,e,who);return s;}if(e.cast){for(let id of e.cast)summon(id);[who,other]=e.cast;}else{if(e.sharedVoices&&!e.sharedVoices[actor])actor=Object.keys(e.sharedVoices)[0];if(actor&&Game.get(actor)){summon(actor);who=actor;}if(second&&Game.get(second)&&second!==who){summon(second);other=second;}if(e.pair&&(!other||other===who))other=Game.active(s).find(x=>x.id!==who)?.id;}if(['health','illness','seasonalCold'].includes(e.id)){for(const c of Game.chars().filter(c=>c.id!==who).slice(0,2))summon(c.id);}if(['health','illness','seasonalCold'].includes(id)){summon('tsurumaru_kuninaga');summon('heshikiri_hasebe');}if(e.reform?.series&&e.reform.step>1)(s.dailySeries??={})[e.reform.series]={step:e.reform.step-1,month:s.month-(e.reform.delay||0)};Game.beginEvent(s,e,who,e.sharedVoices?(second&&second!=='solo'?other:false):e.pair?other:null,key.split(':')[4]||false);}else if(kind==='journey'){s.pending={type:'sortieOffer',mode:id}}else if(kind==='mission'){s.pending=null;s.experience=1000;if(id==='report')Game.startReport(s);else {s.offers=[{id,offered:s.month}];Game.startMission(s,id,trialOrder())}}else if(kind==='child'){s=Game.create('',{},123);if(id==='festival192')s.province=CFG.provinces[+key.split(':')[2]||0];s.month=(CHILD_EVENTS.find(e=>e.id===id).age)*12;s.pending={type:'childChoice',id}}else if(kind==='raidCard'&&Game.raidCardInfo(id)){s.settings.peaceful=id!=='fate';if(id==='fate')s.appointed=s.month-CFG.ward.raidMinMonths;Game.beginEvent(s,devCurrentEvents().find(e=>e.id==='crisis'),who);s.pending.attack=true;Game.startCrisis(s);s.pending.puzzle.cards=[id,'support','guard'];s.pending.puzzle.outcome='secured';}else if(key==='raid'||key==='raidWeak'){if(key==='raidWeak'){s.settings.peaceful=false;s.health=25;s.stability=25;s.unity=25;s.spirit=20;}Game.beginEvent(s,devCurrentEvents().find(e=>e.id==='crisis'),who);s.pending.attack=true;}else if(key==='ward85'){s.month+=12;Game.beginEvent(s,devCurrentEvents().find(e=>e.id==='crisis'),who);s.pending.wardPreRaid=true;s.pending.manual=true;}else if(kind==='drop85'){const finder=id||who;summon(finder);s.pending={type:'sortieOffer',mode:'normal'};if(!Game.startJourney(s,'normal',[finder]))return null;Object.assign(s.pending,{stage:'drop',finder,dropId:Game.candidates(s)[0]?.id,outcome:'成功',grade:2});}else if(key==='crisis'){Game.beginEvent(s,devCurrentEvents().find(e=>e.id==='crisis'),who);Game.startCrisis(s)}else if(kind==='ending'){
 const key=id&&ENDINGS[id]?id:'chapter';
 s.month=12*({age:86,illness:64,retire:70,succession:55,chapter:40,crisis:36,distrust:31,audit:31}[key]||40);
 if(key==='illness')s.health=25;
 if(['audit','distrust','crisis','illness'].includes(key))s.settings.peaceful=false;
 if(key==='audit')s.swords.forEach(x=>x.trust=55);
 if(['audit','distrust'].includes(key)){s.unity=20;s.stability=20;s.managementMonths=30}
 Game.finish(s,key,key==='crisis'?'raid':null);
}else if(['scout','name','initial'].includes(key)){s=Game.create('',{},123);s.month=240;s.rankKnown=true;s.pending={type:key}}else if(key==='day'){s.pending={type:'day',who,text:Game.nearLine(s,'nearDay')}}else if(key==='anniversary'){s.month+=120;s.pending={type:'anniversary',who,lines:[{id:who,text:Game.nearLine(s,'anniversary')}]}}else if(kind==='resonance'){ who=SPIRIT_NIGHTS[id]?id:'kashuu_kiyomitsu';summon(who);s.spirit=Game.maxSpirit(s);s.promoted=false; s.readerTrack={book:who,choices:{[who]:'book'},nextAt:0}; s.readingRecords={[who]:{...Novel.progress(who,s),completed:Novel.data[who].map((_,i)=>i)}}; s.pending={type:'resonance',who,variant:actor==='1'?1:0,manual:true}; }else if(kind==='personal'){if(id&&Game.get(id)){summon(id);who=id;}s.pending={type:kind,who};}else if(kind==='invite'){summon(id);s.pending=null;Game.preview204(s,id,key.split(':')[2]||'0');}else if(kind==='care'){summon(id);s.spirit=10;s.pending={type:'spiritWarning',who:id};}else s.pending=null;}return s;}
let devTrial=null,devInspectKey=null;
function devRun(key){if(!sandboxMode)return;const state=devMakeState(key);if(!state||(!state.pending&&!state.ending&&!['play','new'].includes(key))){toast('この試遊条件では開始できませんでした。');return;}if(state.pending){const p=state.pending;p.cutShown=false;if(p.type==='veil'&&p.part===2)p.cut=true;if(p.type==='resonance')p.nightOpened=false;if(p.type==='mission'&&p.puzzle?.kind==='investigationMatch')p.previewMail=true}
 devTrial={key,section:debugSection,profile:devReturnProfile?devProfileId:null,tab:devProfileTab,inspect:devInspectKey};hide();s=state;titleScreen=false;suspended=false;tab='home';running=false;draftName='';cooldownUntil=0;sync();}
function devBack(){if(!sandboxMode)return;const t=devTrial;devTrial=null;hide();s=devState()?JSON.parse(JSON.stringify(devState())):null;titleScreen=true;suspended=false;running=false;clearInterval(timer);render();if(t?.inspect){debugSection=t.section;devInspect(t.inspect);}else if(t?.profile){devProfile(t.profile,t.tab);}else{debugSection=t?.section||'home';developerMenu();}}

function devEventText(key){const [kind,id]=key.split(':');if(kind==='event'){const e=devCurrentEvents().find(x=>x.id===id);if(!e)return '';if(e.reform){const d=e.reform,renderLines=a=>a.map(([i,text])=>i===null?`<p>${h(text)}</p>`:person(d.cast[i],text)).join('');return `<p>${h(d.text)}</p>${renderLines(d.script)}${d.branches.length?d.branches.map(([q,r,end])=>devDetails(q,renderLines(r)+`<p>${h(end)}</p>`)).join(''):`<p>${h(d.ending)}</p><p>読了：見守った</p>`}${d.series?`<p class="hint">連続日常 第${d.step}話${d.step>1?'・前話読了から'+d.delay+'か月':''}</p>`:''}`;}const trial=devMakeState(key);if(!trial?.pending)return '<p>試験状態を作成できません。</p>';const p=trial.pending,options=e.game?[]:Game.eventOptions(p);const start=trial.logs.length;const cold=e.id==='seasonalCold'?window.COLD_VISITS?.[p.who]:null;return `<p>${h(e.text)}</p>${cold?`<p>${h(Game.get(p.who).name)}が訪ねてきた。目に留まったのは、${h(cold[0])}。</p>`:''}${(p.lines||[]).map(l=>person(l.id,l.text)).join('')}${e.id==='seasonalCold'?'<p>今日は急ぎの用事を置いて、静かな時間を過ごそう。</p>':''}${e.game?'<p>ミニゲームで結果が変わります。実画面で確認してください。</p>':''}${options.map((t,i)=>{const copy=JSON.parse(JSON.stringify(trial));const ok=Game.resolve(copy,i);if(ok&&copy.pending?.care){for(const a of [0,1,3])Game.careStep(copy,a);Game.careFinish(copy);}const rows=copy.logs.slice(start);return devDetails('行動 '+(i+1)+'：'+t,ok?rows.map(r=>r.id?person(r.id,r.text):`<p>${h(r.text)}</p>`).join(''):'<p>この分岐は試遊画面で確認してください。</p>');}).join('')}<p class="hint">表示は選択した登場人物・固定試験乱数での一例。候補台詞・条件により変動します。</p>`;}if(kind==='child'){if(id==='festival192')return CFG.provinces.map((v,i)=>devDetails(v,'<p>'+h(local192[i])+'</p>'+btn('この国で試す','devRun','child:festival192:'+i))).join('');const e=CHILD_EVENTS.find(x=>x.id===id);return e?`<p>${h(e.text)}</p>${orderedChild104(e).map(({c})=>devDetails(c.text,`<p>${h(c.memory||'')}</p>`)).join('')}`:'';}if(kind==='mission'){const m=PLAYABLE_MISSIONS.find(x=>x.id===id);return m?`<p>${h(m.desc)}</p><p>解放レベル：${h(m.level)}／報酬：${h(m.reward)}</p><p>進行・結果は実画面で確認できます。</p>`:'';}if(kind==='journey'){const j=JOURNEY_TYPES[id];return j?`<p>編成と選択により画面・結果が変化します。</p>`:'';}if(key==='ending')return endingGuide185()+Object.entries(ENDINGS).map(([id,e])=>devDetails(e.title,`<p>${h(e.text)}</p>${btn('実画面','devRun','ending:'+id,'wide')}`)).join('');if(key==='birth')return ORIGINS.map(o=>devDetails(o.name,`<p>${h(o.child)}</p>`)).join('');if(key==='initial'||key==='first')return Game.chars().filter(c=>c.initial).map(c=>person(c.id,c.dialogue.first?.[0]||c.dialogue.summon[0])).join('');if(key==='day')return '<p>自由時間の選択。鍛刀、内番、会話、外出、通常出陣、休養。霊力・資源・在籍状況によって選択可能な項目が変わります。</p>';if(key==='outing')return '<p>同行する刀と選択した場面により本文が変化します。刀剣別資料の会話から各場面の原稿と実画面を確認できます。</p>'+btn('刀剣別資料へ','devSection','profiles','wide');if(key==='crisis')return devEventText('event:crisis');if(key==='name')return '<p>就任時の辞令。配属先・認定霊力・就任年齢・理由・出自・得意分野・顕現上限・氏名登録欄が表示されます。値は本編の状態によって変わります。</p>';if(key==='personal')return Game.chars().map(c=>devDetails(c.name+'｜'+c.event.title,'<p>'+h(c.event.intro)+'</p>'+person(c.id,c.event.line)+c.event.choices.map((v,i)=>player194(v)+person(c.id,c.scenes.personal[i])).join('')+btn('実画面','devRun','personal:'+c.id,'wide'))).join('');if(key==='spiritWarning')return Game.chars().map(c=>devDetails(c.name,devReadable(c.spiritCare)+btn('実画面','devRun','care:'+c.id,'wide'))).join('');if(key==='anniversary')return Game.chars().map(c=>devDetails(c.name,devReadable(c.dialogue.anniversary))).join('');if(key==='resonance')return supplyShelf();return '<p>専用画面の本文・選択肢は下の実画面で確認できます。進行によって内容が変わる場面です。</p>';}
function devInspect(key){if(key==='vList'){visitMenu();return}if(key==='hundred'&&sandboxMode){devTrial=null;devReturnProfile=false;devInspectKey=key;show('百年の約束・全'+Object.keys(VEIL).length+'振り',btn('一覧へ','devSection',debugSection)+springShelf(),'debug');body.scrollTop=0;return}if(key.startsWith('event:')&&!devCurrentEvents().some(e=>e.id===key.split(':')[1]))return;if(!sandboxMode)return;if(key==='veil'||key.startsWith('veilPerson:')){
 devTrial=null;devReturnProfile=false;devInspectKey=key;
 const only=key.split(':')[1];
 if(!only){
  const roster=Game.chars().filter(c=>Game.nameScenes209(c.id).length||VEIL[c.id]);
  show('真名・神隠し',btn('一覧へ','devSection',debugSection)+'<p>刀剣男士を選ぶと、真名の記録と試遊できる場面が開きます。</p><div class="dev-nav">'+roster.map(c=>btn(c.name,'devInspect','veilPerson:'+c.id)).join('')+'</div>','debug');
 }else{
  show('真名・神隠し　'+Game.get(only).name,btn('人物一覧へ','veilIndex100','veil')+veilShelf(only),'debug');
 }
 return
}if(key==='scout'||key==='inherit'){devTrial=null;devReturnProfile=false;devInspectKey=key;show(key==='scout'?'スカウト':'本丸継承','<div class="dev-nav">'+btn('一覧へ','devSection',debugSection)+btn('本編に戻る','devExit')+'</div>'+arrivalShelf(key),'debug');body.scrollTop=0;return}if(key==='resonance'){devTrial=null;devInspectKey=key;show('霊力供給','<div class="dev-nav">'+btn('一覧へ','devSection',debugSection)+btn('本編に戻る','devExit')+'</div>'+devConditions(key)+supplyShelf(),'dev');return;}devTrial=null;devReturnProfile=false;devInspectKey=key;let [kind,id,actor,second]=key.split(':');const e=kind==='event'?devCurrentEvents().find(x=>x.id===id):null;if(e&&!e.cast&&!actor){actor=(Game.eventActors(e)[0]||Game.chars()[0]).id;second=e.pair?Game.chars().find(c=>c.id!==actor)?.id:null;key='event:'+id+':'+actor+(second?':'+second:'');devInspectKey=key;}const m=kind==='mission'?PLAYABLE_MISSIONS.find(x=>x.id===id):null;const title=e?.title||m?.name||(kind==='child'?CHILD_EVENTS.find(x=>x.id===id)?.title:kind==='journey'?JOURNEY_TYPES[id]?.name:null)||({birth:'誕生',scout:'スカウト',inherit:'本丸継承',veil:'神隠し・神縁',name:'辞令',initial:'初期刀選択',day:'自由時間',anniversary:'周年',personal:'個別イベント',resonance:'霊力供給',ending:'エンディング',spiritWarning:'休養提案',outing:'外出',crisis:'結界修復',first:'初鍛刀'})[key]||key;const roster=e?Game.eventActors(e):Game.chars();const select=(name,selected)=>`<select id="${name}">${name==='devActor2'&&e?.optionalPair?'<option value="solo" '+(selected==='solo'?'selected':'')+'>一振りのみ</option>':''}${roster.map(c=>`<option value="${h(c.id)}" ${c.id===selected?'selected':''}>${h(c.name)}</option>`).join('')}</select>`;const chooser=e&&!e.cast?`${e.sharedVoices?`<p class="muted">共通会話：候補${roster.length}振り／必要1振り（2振りは任意）</p>`:''}<label>登場する刀${select('devActor',actor||roster[0].id)}</label>${e.pair||e.optionalPair?`<label>相手の刀${select('devActor2',second||(e.optionalPair?'solo':roster[1]?.id))}</label>`:''}`:'';show(title+'・確認',`<div class="dev-nav">${btn('一覧へ','devSection',debugSection)}${btn('本編に戻る','devExit')}</div>${chooser}${e?.pair?`<div class="dev-nav">${btn('通常版','devInspect',key.split(':').slice(0,4).join(':'))}${DailyTone.pairIntro.map((_,i)=>btn('軽快版 '+(i+1),'devInspect',key.split(':').slice(0,4).join(':')+':light'+i)).join('')}</div><p class="hint">軽快版の導入候補：${DailyTone.pairIntro.map(t=>h(t.replace("{a}",Game.get(actor||roster[0].id).name).replace("{b}",Game.get(second||roster[1].id).name))).join(" ／ ")}</p>`:''}<h3>発生条件</h3>${devConditions(kind==='event'?'event:'+id:key)}<h3>テキスト確認</h3>${devEventText(key)}<h3>実画面・テストプレイ</h3><p class="hint">発生条件を待たずに試験状態で開始します。本編には反映されません。</p>${btn('実画面を開く','devRun',key,'primary wide')}`,'dev');const change=()=>{const a=$('devActor')?.value,b=$('devActor2')?.value;devInspect(kind+':'+id+':'+a+(b?':'+(b===a?roster.find(c=>c.id!==a).id:b):'')+(/:light[0-2]$/.test(key)?':'+key.split(':').at(-1):''));};if($('devActor'))$('devActor').onchange=change;if($('devActor2'))$('devActor2').onchange=change;}

let autoTimer=null;
function cancelAuto(){clearTimeout(autoTimer);autoTimer=null;}
function autoChoices(p){if(body.querySelector('[data-act=readDispatch194]'))return [];if(!p||p.manual||p.attack||p.puzzle||p.summonedId)return [];let choices=[...body.querySelectorAll('button[data-act]:not(:disabled)')];let by=(...acts)=>choices.filter(b=>acts.includes(b.dataset.act));switch(p.type){case 'result':return [];case 'day':{let sub=by('beginOuting','beginChat','duty','dailyPlace');return sub.length?sub:by('dayDuty','dayPlaces','dayChat','dayOuting','resolve');}case 'chat':return by('chatReply','endChat');case 'outing':return by('resolve');case 'routine':case 'event':{let e=p.type==='event'?EVENTS.find(e=>e.id===p.id):null;if(e&&(e.game||['crisis','health','illness','seasonalCold'].includes(e.id)||e.groupScene||e.cast))return [];if(p.other&&!e?.sharedVoices){if(e?.id==='pair')return by('pairAnswer');if(p.entered)return by('pairAnswer','resolve').filter(b=>b.dataset.arg!=='-1');let watch=by('pairAnswer','resolve').filter(b=>b.dataset.arg==='-1'),enter=by('pairEnter');return watch.length&&enter.length?(Math.random()<.7?watch:enter):by('resolve');}return by('resolve');}case 'lifeScene':return p.kind==='invite'?by('resolve').filter(b=>String(b.dataset.arg)!=='2'):[];case 'childChoice':return [];default:return [];}}
function freeTimeUnavailable(){
 if(s?.pending?.type!=='day')return;
 s.pending.manual=true;cancelAuto();sync();
 toast('予定を開けませんでした。別の予定を選ぶか、ページを再読み込みしてください。');
}
function armAuto(){cancelAuto();if(!running||!s?.settings?.auto||!s.pending||suspended||animating||!modal.open||modalKind!=='pending'||titleScreen||sandboxMode)return;const p=s.pending,life=s;if(p.manual||p.type==='spring'||p.type==='trueName'||p.type==='veil'||p.type==='farewell'||p.type==='result'||p.type==='chat'&&(p.round>=2||Number.isInteger(p.branch)))return;const tempo=Tempo.decision(s);let b=null;if(tempo){b=[...body.querySelectorAll('button[data-act]:not(:disabled)')].find(el=>el.dataset.act===tempo.act&&el.dataset.arg===tempo.arg);}else if(Tempo.mode(s)==='careful'&&p.type!=='day'&&!(p.type==='chat'&&['chat','duty'].includes(Tempo.day(s)))){const bs=autoChoices(p).filter(el=>el.dataset.act!=='endChat');if(bs.length)b=bs[Math.floor(Math.random()*bs.length)];}if(!b&&!tempo)return;const html=body.innerHTML;autoTimer=setTimeout(()=>{autoTimer=null;if(s!==life||s.pending!==p||!running||!s.settings.auto||suspended||animating||!modal.open||modalKind!=='pending'||sandboxMode||body.innerHTML!==html)return;if(tempo){const d=Tempo.decision(s);if(!d||d.act!==tempo.act||d.arg!==tempo.arg)return;if(b?.isConnected&&!b.disabled)Game.autoVeil(()=>b.click());else if(['beginChat','duty'].includes(d.act))Game.autoVeil(()=>action(d.act,d.arg)).catch(console.error);}else if(b?.isConnected&&!b.disabled)Game.autoVeil(()=>b.click());},tempo?.delay??CFG.autoDelay);}
function startLifePlayback(){if(![1,2,4,8].includes(s.settings.speed))s.settings.speed=2;running=!s.ending;startTimer();}
// The reading notice is a separate UI event, not a relationship event.
function readingRouteScreen(id,preview=false){
 const intro=window.READING_INTROS?.[id];if(!intro)return false;
 const choices=preview?(Novel.data[id]?['book','loyal']:['loyal']):Novel.readingChoices(s,id);
 if(!choices.length)return false;
 const [title,text,book,loyal,line]=intro;
 const option=(key,label,caption)=>`<button class="reading-route-choice" data-act="${preview?'devReadingPick':'readingPick'}" data-arg="${h(id+':'+key)}"><strong>${h(label)}</strong><small>${h(caption)}</small></button>`;
 show(title,`<div class="novel-heading"><small>関係深化Ⅰ · 物語を読む</small></div><div class="row">${portrait(id)}<strong>${h(Game.get(id).name)}</strong></div><article class="novel-paper"><p>${h(text)}</p>${line?person(id,line):''}</article>${choices.includes('book')?'<p class="novel-entry-note">恋刀の物語を選ぶと、この一振りの忠臣の物語には進めません。</p>':''}<div class="novel-controls">${choices.includes('book')?option('book',book,'恋刀の物語'):''}${option('loyal',Game.loyalCandidates(id)[0].series,'忠臣の物語 · 全6話')}${preview?btn('資料室へ','devProfile',id,'ghost wide'):''}</div>`,preview?'debug':'readingNotice');
 modal.classList.add('novel-modal');body.scrollTop=0;return true;
}
function ask195(message){
 return new Promise(resolve=>{
 const d=document.createElement('dialog');d.className='ask195';
 d.innerHTML='<form method="dialog"><h3>確認</h3><p>'+h(message)+'</p><div><button value="cancel" autofocus>戻る</button><button class="primary" value="yes">進める</button></div></form>';
 d.onclose=()=>{d.remove();resolve(d.returnValue==='yes')};document.body.append(d);d.showModal()
 })
}
function loyalText(id,t){
 return String(t||'').split(/(「[^」]+」|『[^』]+』)/gu).map(v=>v.trim()).filter(Boolean).map(v=>{
 if(v.startsWith('『'))return player194(v.slice(1,-1));
 if(v.startsWith('「')&&id)return person(id,v.slice(1,-1));
 return '<p class="prose195">'+h(v)+'</p>'
 }).join('')
}
function loyalResult195(p){
 const id=p.speaker195||Game.chars().find(c=>Game.loyalCandidates(c.id).some(q=>q.title===p.title))?.id;
 const rows=p.rows||[],i=rows.findIndex(r=>r.kind==='choice');
 return '<article class="novel-paper">'+rows.map((r,j)=>{
 const t=r.text||'';return (j===i?'<div data-follow>':'')+(r.kind==='choice'?player194(t):t.startsWith('後日談　')?'<h4>後日談</h4>'+loyalText(id,t.slice(4)):loyalText(id,t))
 }).join('')+(i>=0?'</div>':'')+'</article>'
}
function risk195(t){
 const hint={'安定度':'「状態」で設備を修繕（資源200で＋8）','霊力':'出陣・鍛刀を控え、自由時間に休む','資源':'運営方針を「任務重視」にして貯める','活動報告':'次の依頼で「記録を開く」から提出','任務':'体力のある部隊で任務を成功させる','結界':'次の修復で紋様の半分以上を揃える'};
 return '<div class="risk197"><b>'+h(t)+'</b><span>'+h(Object.entries(hint).find(([k])=>t.startsWith(k))?.[1]||'「状態」で確認')+'</span></div>'

}

function loyalPage(id,q){return `<div class="bond-chapter">${h(Game.get(id).name)} · ${h(q.series)}<br>回想　${q.stage}　第${q.number}話／全6話</div><article class="novel-paper">${loyalText(id,q.intro)}</article>`}
function readingLoyalPreview(id,preview=false,branch=-1){
 if(!preview&&Game.loyalHidden(s,id))return;
 const sc=Game.loyalCandidates(id)[0];if(!sc)return;
 const selected=Number.isInteger(branch)&&branch>=0&&branch<sc.choices.length;
 const content=loyalPage(id,sc)+(selected?`${player194(sc.choices[branch])}${loyalText(id,sc.replies[branch])}${loyalText(id,sc.end)}`:'');

 show(sc.title,`<div class="novel-heading"><small>${h(Game.get(id).name)} · 忠臣ルート（試し読み・進行に影響しません）</small></div>${content}${selected?'':sc.choices.map((t,i)=>btn(t,'loyalPreviewPick',id+':'+i,'choice wide')).join('')}${btn(preview?'資料室へ':'本編へ戻る',preview?'devProfile':'readingReturn',id,'primary wide')}`,preview?'debug':'readingNotice');modal.classList.add('novel-modal');body.scrollTop=0;
}
function offerReadingNotice(){
 if(Date.now()<cooldownUntil||sandboxMode||titleScreen||modal.open||s?.pending||suspended||animating)return false;
 const before=JSON.stringify(s?.readerTrack),entry=Novel.readingNotice(s);
 if(before!==JSON.stringify(s?.readerTrack))save();
 if(!entry)return false;
 autoReading=true;novelView=null;
 if(entry.kind==='choice')return readingRouteScreen(entry.id);
 novelPage(entry.id,entry.i,entry.focus);return true;
}
function progress190(t){
 const q=Game.unrest(t);
 return '<p>不信 '+q.bad.length+' / '+q.all.length+'振り（必要 '+q.need+'振り）　結束 '+t.unity+'　悪化 '+(q.ok?t.revolt190||0:0)+' / 12か月</p>'+(q.bad.length?'<p>'+q.bad.map(x=>h(Game.get(x.id).name)+'（'+x.trust+'・'+h(x.hurt190)+'）').join('、')+'</p>':'')
}
function unrestIntro202(p){
 const k=p.r?12:p.stage;
 const [tag,title,story,next]={
  2:['執務室の前','ためらう声',Game.get(p.who)?.name+'が、廊下で足を止めた。幾度か言葉を探してから、審神者を呼ぶ声がした。','声をかける'],
  6:['夕餉のあと','消えた笑い声','膳を片づける音だけが、広間から響いてくる。執務室の戸を、近侍が静かに叩いた。','近侍を迎える'],
  9:['夜明け前','広間の灯','まだ夜も明けぬうちから、広間には明かりが灯っていた。廊下を急ぐ足音が、執務室の前で止まる。','近侍の話を聞く'],
  12:['夜明け前','襖の向こう','ひとつ、またひとつ。足音が重なり、襖の向こうでぴたりと止んだ。誰も、朝の挨拶をしない。','襖を開ける']
 }[k];
 const crest='<svg aria-hidden="true" viewBox="0 0 88 70" width="74" height="60" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="44" cy="35" r="31" opacity=".5"/><path d="M12 60H76M20 60V13H68V60M44 13V60M25 20H63M36 37v6M52 37v6"/>'+(k===12?'<path d="M7 62L81 8" stroke-width="3"/>':'<path d="M8 49L27 30L38 41L59 20L80 41" opacity=".35"/>')+'</svg>';
 show('本丸の異変','<section class="dispatch200 unrest202"><div class="seal200">'+tag+'</div>'+crest+'<div class="subject200">'+title+'</div><div class="message200">'+story+'</div></section>'+btn(next,'readDispatch194','','primary wide'),'pending',true);body.scrollTop=0
}
function page190(p){
 running=false;clearInterval(timer);cancelAuto();
 if(!p.cutShown){unrestIntro202(p);return}
 if(p.r){
 const r=p.r;
 show('折れた忠義','<div class="dark190"><p>度重なる訴えにも、本丸の暮らしは変わらなかった。夜明け前、審神者が襖を開けると、刀剣男士たちが廊下を塞いでいた。列の先頭で、'+h(Game.get(r.lead).name)+'が刀を抜いた。</p>'+person(r.lead,r.quote)+(r.aside?'<p>'+h(r.aside)+'</p>':'')+(r.who?person(r.who,r.pledge):'')+'<p>'+h(r.text)+'</p></div>'+btn(r.who?'現世へ':'人生の記録へ','end190','','choice'),'pending',true);return}
 const k=p.stage;
 const choices=k===2?['「すぐに手入れしよう」信頼＋5'+(s.resources<15||s.spirit<3?'（応急）':'')+'・1か月','「今は出陣を休んでいて」体力＋15','「もう少し待って」信頼−8・結束−2']:['「皆の話を聞こう。今日は全員休ませて」','「一緒に立て直そう。手入れを待つ者はいる？」',k===6?'「今は任務を優先して」全員の信頼・結束−5':'「もういい。下がって」全員の信頼・結束−10'];
 show(k===2?'手入れの願い':k===6?'近侍からの進言':'最後の進言','<p>'+h(p.text)+'</p>'+person(p.who,Game.V190[p.who][k===2?2:k===6?3:4])+progress190(s)+(k===9?'<p>ここで退け、あと3か月条件が続けば謀反が起きます。</p>':'')+choices.map((c,i)=>btn(c,'answer190',i,'choice')).join(''),'pending',true)
}
function report190(t){
 const e=t.ending,r=e.r;
 return '<small>時の政府　特別調査記録</small><h2>'+h(e.title)+'</h2><p>'+h(t.name)+'　享年 '+Math.floor(e.month/12)+'歳 ／ 事件時 '+date189(r.at)+'<br>在任 '+Math.floor((r.at-t.appointed)/12)+'年　所属 '+r.count+'振り ／ 不信 '+r.bad+'振り　結束 '+r.unity+'<br>初期刀 '+h(Game.get(e.initial)?.name||'なし')+' ／ 近侍 '+h(Game.get(r.near)?.name||'なし')+'<br>首謀者 '+h(Game.get(r.lead).name)+' '+h(r.relation)+'</p>'+person(r.lead,r.quote)+(r.aside?'<p>'+h(r.aside)+'</p>':'')+(r.who?person(r.who,r.pledge):'')+'<p>'+h(r.text)+'</p><p>'+h(e.text)+'</p>'+(r.who?'<h3>現世の日誌</h3>'+diary189(e):'<p>執務机の引き出しに、就任当時の写真が一枚残っていた。審神者と初期刀が肩を寄せて笑っていた。</p>')
}
function demo190(b){
 const t=devMakeState('play');t.month=396;t.appointed=240;t.ageEnd=960;t.settings.peaceful=false;t.pending=null;t.unity=20;
 const ids=['heshikiri_hasebe','ookurikara','kasen_kanesada','kashuu_kiyomitsu','tsurumaru_kuninaga','sasanuki'];
 t.swords=ids.map((id,i)=>({...t.swords[0],id,role:i?'所属':'近侍',joined:245,trust:i>=2?5:96,fatigue:0,status:'通常',hurt190:i>=2?'手入れの放置':null,personal190:i>=2,relationship:{route:(b==='B'&&i===0||b==='D'&&i===2)?'loyal':null,progress:6}}));
 t.near=ids[0];t.initial=ids[3];if(b==='C'){let id=ids[1];t.readerTrack={book:id,choices:{[id]:'book'}};t.readingRecords={[id]:{...Novel.progress(id,t),completed:[0,1,2,3,4,5,6,7]}}}
 t.revolt190=12;t.first190=t.last190=true;Game.revolt190(t);return t
}
function paper191(p){
 running=false;clearInterval(timer);cancelAuto();
 const b=(t,a,i,no=false)=>btn(t,a,i,'choice',no);
 let title='',html='';
 if(p.type==='last191'){
 title=p.special?'約束を交わした後の一日':'最後の一日';
 html='<p>'+h(p.intro)+'</p>';
 const all=Game.rank204(s);
 if(!p.person){
  html+='<h3>誰に会いたい？</h3>'+all.map(x=>{
   const roles=[x===all[0]&&x.trust>20?'縁の深い一振り':'',x.id===s.initial?(s.heirId===x.id?'継承刀':'初期刀'):'',x.summonKind==='初鍛刀'?'初鍛刀':'',x.id===s.near?'近侍':'',Game.bond190(s,x)].filter(Boolean);
   return b(Game.get(x.id).name+(roles.length?'（'+roles.join('・')+'）':''),'last191',x.id)
  }).join('')+b('皆に会いたい','last191','all')+b('静かに眠る','last191','quiet')
 }else{
 const d=Game.ARC191[p.person]?.story;
 if(d)html+='<p>'+h(d[0])+'</p>'+person(p.person,d[1]);
 if(!p.reply)html+=[d[2],'「手を繋いでくれる？」',p.role===1&&s.heirId===p.person?'「本丸を継いだ日、そばにいてくれてありがとう」':(p.role===5&&Add199[p.person]?.mar?.審神者||Game.PROMPT191[p.role])].map((l,i)=>b(l,'last191',i)).join('');
 else html+=(d?'<p>◆ '+h(p.label)+'</p>'+person(p.person,p.reply)+(p.after?'<p>'+h(p.after)+'</p>':''):(p.person==='all'?'<div class="row">'+all.map(x=>portrait(x.id)).join('')+'</div>':'')+'<p>'+h(p.reply)+'</p>'+(p.group||[]).map(v=>person(v.id,v.text)).join(''))+b(p.special?'その後の日々へ':'人生の記録へ','last191','end')
 }
 }else if(p.type==='health191'){
 title=p.force?'床に伏す':s.health<=20?'近侍からの休養の提案　体調悪化':'体調不良';
 html=(Game.ARC191[p.who]?person(p.who,Game.ARC191[p.who].rest[0]):'')+(s.spirit<=Game.maxSpirit(s)*CFG.ward.lowRatio?'<p>霊力も減っています。療養を選ぶと、健康と霊力を一緒に回復できます。</p>':'')+'<p>健康 '+s.health+' ／ 100</p><p>'+(p.force?'起き上がろうにも力が入らない。今日は仕事を皆に任せることにした。':'筆を持つ手が止まった。同じ行を三度読み返している。近侍が仕事を引き受けると申し出た。')+'</p>'+b('ひと月休む（健康＋15）','bed191',0)+(p.force?'':b('しばらく皆に任せる（3か月・健康＋35・資源−50）','bed191',1,s.resources<50)+b('仕事を続ける','bed191',2))
 }else{
 const k=p.stage;
 title=({6:'運営改善の要請',12:'監査通告',18:'立入監査',19:'監査官を見送って',20:'監査官の返答',24:'最終審査・記録の照合',25:'最終審査の結果',26:'最後の辞令'})[k];
 if(k===6)html='<p>執務室の通信機に、時の政府の紋が浮かんだ。</p>'+official('本丸の運営に支障が出ています。立て直しをお手伝いしましょうか。')+b('政府に支援を求める（資源＋150・霊力＋30・安定度＋10）','au191',0,s.support191)+b('近侍と立て直す（1か月・安定度＋15・結束＋5）','au191',1)+b('自力で改善する','au191',2);
 if(k===12)html='<p>時の政府から、朱印の押された監査通告書が届いた。</p>'+official('近侍と指摘事項をご確認ください。改善が見られなければ、監査官が本丸を訪ねます。')+b('通告を受け取る','au191',0);
 if(k===18)html='<p>執務室に通された監査官は、当番の記録や蔵の帳面を一つずつ確かめた。やがて筆を置き、審神者に向き直る。</p>'+mask193(p.who,'監査官',p.who==='yamanbagiri_chougi'?'帳面の確認は済んだ。もう一つ、聞かせてほしい。君は今後もこの本丸を率いるつもりかな？':'さて、僕からはもう一つだけ。お前さん、これからもここの主でいたいかい？')+b('「この本丸を守りたいです」','au191',0)+b('「皆とも相談させてください」','au191',1)+b('辞任する（通常引退）','au191',2);
 if(k===20)html='<p>「この本丸を守りたいです」</p>'+mask193(p.who,'監査官',p.msg);
 if(k===19)html=person(p.who,p.msg)+b('「ありがとう。一緒にやってみよう」','au191',0);
 if(k===19||k===20){const note='<p>監査官が残した書状には、運営の悪化がこのまま続けば、半年後に最終審査が行われるとあった。</p><small>指摘事項が1件以下の月は、監査の進行が2か月分戻ります。</small>';html=k===20?html+note+b('書状を受け取り、監査官を見送る','au191',0):note+html};
 if(k===24){let q=p.puzzle,n=q.answers.length;html=official('これより最終審査を行います。照会に応じて、本丸の記録をお示しください。')+'<p>5問中4問以上で合格。提出は一度だけです。</p>'+q.questions.slice(0,n).map((t,i)=>'<p>'+h(t)+' ／ '+h(q.answers[i])+'</p>').join('')+(n<5?'<h3>'+(n+1)+'．'+h(q.questions[n])+'</h3>'+q.options.map(v=>b(v,'answer',v,q.answers.includes(v))).join(''):b('最終報告を提出する','au191',0))+b('入力をやり直す','resetPuzzle','',!n)}
 if(k===25)html=official(p.score>=4?'記録を確認しました。これで監査を終えます。引き続き、本丸をよろしくお願いします。':'確認の取れない記録がありました。審査の結果をお伝えします。')+'<p>'+p.score+' / 5　'+(p.score>=4?'合格。監査を終了します。安定度＋20、霊力＋20、資源＋100。':'不合格。本日をもって審神者の任を解きます。')+'</p>'+b('次へ','au191',0);
 if(k===26)html=official('辞令をお伝えします。本日をもって、審神者の任を解きます。転送の前に、お別れの時間をお取りください。')+'<p>'+h(p.text)+'</p>'+person(p.who,p.line)+b('鍵を返し、現世へ','au191',0);
 if(audits197[k]){
 const i=k/6;
 const danger='<header class="stage197 level'+k+'"><small>政府監査　'+i+' / 4　'+audits197[k][0]+'</small><strong>'+audits197[k][1]+'</strong><div>'+[1,2,3,4].map(j=>'<i class="'+(j<=i?'on':'')+'"></i>').join('')+'</div></header>';
 const count=Math.max(0,p.risks.length-1);
 html=danger+(k===24?'':'<section class="issues197"><strong>指摘 '+p.risks.length+'件　あと'+count+'件改善で危険度が下がります</strong>'+p.risks.map(risk195).join('')+'<small>残り1件以下なら毎月2か月分戻ります。</small></section>')+html
 }
 }
 show(title,html,'pending',true);body.scrollTop=0
}
function record191(t){
 const e=t.ending,p=e.last191;
 if(e.audit){const a=e.audit;return '<small>時の政府　審神者解任記録</small><h2>'+h(e.title)+'</h2><p>'+h(t.name)+' ／ 解任時 '+date189(e.depart)+' ／ 享年 '+Math.floor(t.month/12)+'歳<br>在任 '+Math.floor((e.depart-t.appointed)/12)+'年 ／ 所属 '+a.count+'振り ／ 政府保護 '+(a.count-(a.route==='B'?1:0))+'振り<br>初期刀 '+h(Game.get(e.initial)?.name)+' ／ 最後の近侍 '+h(Game.get(a.near)?.name)+'</p><p>'+h(a.text)+'</p>'+person(a.who,a.line)+diary189(e)}
 if(!p)return '';
 return '<details open><summary>'+(p.special?'約束を交わした後の一日':'最後の会話')+'</summary><p>'+h(p.intro)+'</p>'+(p.label?'<p>'+h(Game.ARC191[p.person].story[0])+'</p>'+person(p.person,Game.ARC191[p.person].story[1])+'<p>'+h(p.label)+'</p>'+person(p.person,p.reply):'<p>'+h(p.reply)+'</p>')+'</details>'
}
function progressLife(){if(Date.now()<cooldownUntil||s.phase==='exile')return;if(!s.pending&&!s.ending&&s.appointed!==null&&Game.alert189(s)){sync();return}if(offerReadingNotice())return;Game.next(s);sync();if(!modal.open)offerReadingNotice();}
function startTimer(){clearInterval(timer);if(!running||!s||s.ending)return;timer=setInterval(()=>{if(!s||titleScreen||s.pending||s.ending||modal.open||!running||Date.now()<cooldownUntil)return;progressLife()},CFG.tickMs/(s.settings.speed||2))}
async function action(a,arg){
 if(a==='bridge104'){
 if(arg.startsWith('tile')&&s?.pending?.board){
  const p=s.pending
  if(Game.kAct(s,arg)){if(s.pending===p){save();bankDraw104(p)}else sync()}
  return
 }
 if(arg==='back'&&s?.pending?.board&&!(await ask195('調査を中断して帰還しますか？ 翌月以降、鍛刀所から再調査できます。')))return;if(s&&(s.pending?.type==='twin12'?Game.twinAct(s,+arg):Game.kAct(s,arg))){suspended=false;running=false;sync()}return}

 if(['backupCopy','backupShare','backupSelect','backupDownload'].includes(a))return backupAction(a);
 if(a==='pasteJSON')return pasteDialog();
 if(a==='restorePaste'&&!sandboxMode&&$('restoreText'))return restoreBackup(new Blob([$('restoreText').value.trim()],{type:'application/json'}));
 if(a==='trialLead'&&sandboxMode&&trialTeam.includes(arg)){trialLead=arg;developerMenu();return}
 if(a==='trialEncounters'&&sandboxMode){encounters(true);return}
 if(a==='trialAchievements'&&sandboxMode){achievementView('all',true);return}
 if(a==='trialFilter'&&sandboxMode){achievementView(arg,true);return}
 
 if(a==='vAct'){if(Game.visitAct(s,arg)){if(s.pending)sync();else resolved()}return}
 if(a==='vGov'&&s&&!s.pending){
  const ids=Object.keys(VISITORS).filter(id=>!VISITORS[id].anon&&Game.visitAvailable(s,id));
  if(ids.length)show('時の政府に連絡する',ids.map(id=>'<div class="row listitem">'+portrait(id)+btn(Game.get(id).name+'の配属を申請','vAsk',id,'grow')+'</div>').join('')+btn('戻る','close','','wide'),'free');return
 }
 if(a==='vAsk'&&s&&!s.pending&&Game.visitAvailable(s,arg)){
  const q=VISITORS[arg],[cost,en]=Game.visitCost(arg),ok=s.resources>=cost&&s.spirit>=en;
  show(q.anon||Game.get(arg).name,'<p>'+(q.anon?(cost?'資源150・':'')+'霊力20を使って顕現させますか？':'この本丸に迎えますか？')+'</p>'+(ok?'':'<p>必要な資源または霊力が足りません。</p>')+btn(q.anon?'霊力を注ぐ':'本丸に迎える','vJoin',arg,'primary wide',!ok)+btn('今は見送る','close','','wide'),'free');return
 }
 if(a==='vJoin'){if(Game.visitJoin(s,arg)){running=false;clearInterval(timer);suspended=false;sync()}return}
 if(a==='veilIndex100'){devInspect('veil');return}if(a==='audio205'&&sandboxMode){show('音源試聴',Sound205.library(),'audio205');return}
 if(a==='helpClose195'){hide();return}
 if(!sandboxMode&&/^(dev|debug)/.test(a))return;

 if(a==='refreshStats102'&&sandboxMode){LifeStats.admin(body,true);return}

 if(a==='readDispatch194'){if(s?.pending&&!s.pending.cutShown){s.pending.cutShown=true;save();pending();body.scrollTop=0}return}

 if(a==='exSpeed193'&&s?.phase==='exile'){s.exile.speed=[1,2,4,8].includes(+arg)?+arg:1;save();play189();return}
 if(['au191','last191','bed191'].includes(a)){
  if(a==='au191'&&s.pending?.stage===18&&arg==='2'&&!(await ask195('辞任して通常引退の記録を残しますか？')))return;
  const ok=a==='last191'?Game.chooseLast(s,arg):a==='au191'?Game.chooseAudit(s,+arg):Game.bed191(s,+arg);
  if(ok){if(!s.pending)hide();suspended=false;sync();if(a==='last191'&&s.pending?.reply)body.scrollTop=0}return
 }

 if(a==='answer190'||a==='end190'){if(a==='answer190'?Game.answer190(s,+arg):Game.close190(s)){hide();suspended=false;deferredEvent=null;sync()}return}

 if(a==='mend189'){repair189(arg);return}
 if(a==='cancel189'){if(s.pending)pending();else hide();return}
 if(a==='do189'){const ids=[...body.querySelectorAll('.pick189:checked')].map(x=>x.value);if(Game.mend189(s,ids)){suspended=false;deferredEvent=null;hide();sync();toast('手入れを終えました。1か月が経過しました。')}else toast('人数と資源・霊力を確認してください。');return}
 if(a==='pass189'&&s.pending?.type==='low189'){s.pending=null;resolved();return}
 if(a==='ask189'||a==='back189'){defend189(s.pending,a==='ask189');return}
 if(a==='flee189'){if(Game.flee189(s)){s.missionNotice=null;hide();suspended=false;deferredEvent=null;sync()}return}

 if(a==='openLab'&&sandboxMode&&['127.0.0.1','localhost'].includes(location.hostname)){
 show('自由会話研究室','<section id="lab"></section>','lab');
 window.startLab($('lab'),Game.chars(),developerMenu,portrait);return;
 }
if(a==='nightOpen'){if(s?.pending?.type==='resonance'&&!s.pending.nightOpened){s.pending.nightOpened=true;save();pending();body.scrollTop=0;body.querySelector?.('button.choice')?.focus?.({preventScroll:true})}return}if(a==='devDailyPreview'){const [id,key,i]=arg.split(':');devDailyPreview(id,key,i===undefined?-1:Number(i));return}if(a==='devProfileLoyal'){if(sandboxMode)devProfile(arg,'loyal');return}if(a==='newLifeSetup'){newLifeSetup();return}if(a==='saveMenu'){titleSaveMenu();return}if(a==='updateLog'){publicHistory100();return}if(a==='devHistory100'){devHistory100();return}if(a==='devReviewRead'){if(!sandboxMode)return;const [id,i]=arg.split(':');if(!Novel.data[id]?.[+i])return;devReviewQuery=$('devSearch')?.value||'';devReviewOrigin=true;novelPage(id,+i);return}if(a==='devReviewBack'){if(sandboxMode)devReviewBack();return}if(a==='devInspect'){devInspect(arg);return}if(a==='devRetry'){if(sandboxMode&&devTrial)devRun(devTrial.key);return}if(a==='devBack'){devBack();return}if(a==='devProfileRomance'){if(sandboxMode)devProfile(arg,'romance');return}if(a==='loyalPreviewPick'){const [id,i]=arg.split(':');if(sandboxMode||autoReading&&modalKind==='readingNotice')readingLoyalPreview(id,sandboxMode,+i);return}if(a==='replayList'){replayList(arg);return}if(a==='replayExit'){replayBook=null;novelView=null;sword(arg);return}if(a==='replayChapter'){const [id,i]=arg.split(':');if(replayBook===id&&Novel.progress(id,s).completed.includes(+i))novelPage(id,+i);return}if(a==='devReadingChoice'){if(sandboxMode)readingRouteScreen(arg,true);return}if(a==='devReadingPick'||a==='readingPick'){const [id,choice]=arg.split(':');if(a==='devReadingPick'){if(!sandboxMode)return;if(choice==='book'&&Novel.data[id])novelPage(id,0);else if(choice==='loyal')readingLoyalPreview(id,true);return}if(!s||sandboxMode||!autoReading||modalKind!=='readingNotice')return;const entry=Novel.selectReading(s,id,choice);if(!entry)return;save();if(entry.kind==='loyal')readingLoyalPreview(id);else if(entry.kind==='waiting'){show('物語の記録',`<p>これまでの読書記録を引き継ぎました。次の章は解放条件に達すると表示されます。</p>${btn('本編へ戻る','readingReturn','','primary wide')}`,'readingNotice');}else novelPage(entry.id,entry.i,entry.focus);return}if(a==='readingReturn'||a==='readingDisable'){autoReading=false;novelView=null;hide();render();return}if(a==='readingOpen'){if(autoReading&&modalKind==='readingNotice'&&novelView){const {id,i,focus}=novelView;novelPage(id,i,focus);}return}if(a==='exportAll'){portableBackup();return}if(a==='novelCatalogue'){if(sandboxMode)novelCatalogue();return}if(a==='novelChapters'){if(sandboxMode)novelChapters(arg);return}if(a==='novelOpen'){if(!sandboxMode)return;let p=Novel.progress(arg,s);let next=Novel.data[arg].findIndex((_,i)=>!p.completed.includes(i));if(next<0&&!sandboxMode){novelChapters(arg);return;}novelPage(arg,sandboxMode?p.chapter:p.completed.includes(p.chapter)?next:p.chapter,sandboxMode?-1:p.completed.includes(p.chapter)?-1:p.focus);return}if(a==='novelChapter'){if(!sandboxMode)return;let [id,i]=arg.split(':');novelPage(id,+i);return}if(a==='novelFocus'&&novelView){const choices=Novel.data[novelView.id]?.[novelView.i]?.outcomes||[];const j=Number(arg);if(novelView.focus<0&&Number.isInteger(j)&&j>=0&&j<choices.length)novelPage(novelView.id,novelView.i,j);return}if(a==='novelFinish'){novelFinish();return}if(a==='achievements'){achievementView();return}if(a==='achievementFilter'){achievementView(arg);return}if(a==='devRelationshipProfile'){if(sandboxMode){const [id,kind]=arg.split(':');devProfile(id,kind);}return}if(a==='devProfile'){devProfile(arg);return}if(a==='devProfileTab'){devProfile(devProfileId,arg);return}if(a==='new'){diaryFilter='すべて';if(sandboxMode)return;if(s&&!(await ask195('現在の人生を上書きして、新しい人生を始めますか？')))return;const peaceInput=$('newPeace');if(!peaceInput)return;let peaceful=peaceInput.checked;hide();if(s)Save.rememberEncounters(s);s=Game.create('',{},undefined,{peaceful,tempo:'exchange',speed:2});titleScreen=false;suspended=false;draftName='';tab='home';startLifePlayback();sync();return}if(a==='resume'){titleScreen=false;suspended=false;tab='home';s.settings.auto=false;startLifePlayback();sync();return}if(a==='title'){if(sandboxMode){developerMenu();return}running=false;s.settings.auto=false;titleScreen=true;suspended=false;hide();save();render();return}if(a==='reopen'){deferredEvent=null;if(Date.now()<cooldownUntil&&!modal.open){suspended=false;setTimeout(()=>{if(s?.pending&&!titleScreen&&!modal.open&&!suspended)pending()},Math.max(0,cooldownUntil-Date.now()));return}suspended=false;pending();return}if(a==='diaryFilter'){diaryFilter=arg;render();return}if(a==='logFirst'||a==='logLast'){let l=$('logs');if(l){if(a==='logLast')window.scrollTo(0,0);else l.lastElementChild?.scrollIntoView({block:'end'})}return}if(a==='import'){if(sandboxMode){toast('テスト中は読み込みできません');return}$('importFile').click();return}if(a==='close'){dismiss();return}if(a==='help'){help();return}if(a==='openSettings'){settings();return}if(a==='archive'){archive();return}if(a==='encounters'){encounters();return}if(a==='archDetail'){let x=Save.archive()[+arg];if(x?.ending)show(x.ending.title,page192(x),'archive');return}if(a==='debug'){debug();return}if(a==='devMenu'){debugSection='home';developerMenu();return}if(a==='devExit'){exitDev();return}if(a==='devRun'){devRun(arg);return}if(a==='devSection'){debugSection=arg;if(arg==='profiles')devProfileTab='overview';developerMenu();return}if(a==='devAll'){allDialogue();return}if(!s)return;if(a==='swordMemory'){let [id,page]=arg.split('|');swordMemory(id,page);return}if(a==='epilogue'&&s.ending){let list=s.ending.epilogue||Game.lifeEpilogue(s);if(+arg>=list.length){$('epilogue-after')?.scrollIntoView({block:'start'});return}s.ending.epilogueIndex=Math.max(0,+arg);save();renderEnding();document.querySelector('.life-epilogue')?.scrollIntoView({block:'start'});return}if(a==='openSettings'){settings();return}if(a==='noticeStart'){if(s.pending?.type==='missionNotice'){s.pending=null;Game.log(s,'特命調査の準備を始めた。',null,'choice');save();render()}mission(arg);return}if(a==='pairEnter'||a==='pairBack'){s.pending.entered=a==='pairEnter';sync();return}
 if(a==='relationship'||a==='relationChange'){if(Game.beginRelationship(s,arg,a==='relationChange')){suspended=false;tab='swords';sync()}else toast('今は話し合える時期ではありません。');return}if(a==='resolve'){const prev=s.pending;if(Game.resolve(s,+arg)){if(prev===s.pending&&['scout','handover','veil','trueName','spring'].includes(prev?.type)){save();pending();return}if(s.pending?.care)sync();else resolved();}return}if(a==='name'){if(Game.nameSaniwa(s,$('saniwaName').value)){draftName='';resolved()}return}if(a==='initial'){if(Game.chooseInitial(s,arg))resolved();return}if(a==='interactionFocus'){if(Game.setInteractionFocus(s,arg)){save();render();sword(arg)}return}if(a==='dayJourney'){if(Game.voluntaryJourney(s))sync();return}if(a==='dayOuting'){let kind=+arg;if(kind===2){show('どこへ出かける？',btn('万屋（本丸の時代）','dayOuting',3,'choice')+btn(`現代遠征（${new Date().getFullYear()}年頃）`,'dayOuting',4,'choice')+btn('戻る','reopen','','wide'),'pending');return;}show((kind===4?'現代遠征':'万屋')+'：同行する刀',Game.available(s).map(x=>`<div class="row listitem ${fatigueClass(x)}">${portrait(x.id)}<div class="grow"><strong>${h(Game.get(x.id).name)}</strong></div>${btn('選ぶ','beginOuting',x.id+'|'+kind,'',x.lastOuting===s.month)}</div>`).join('')+btn('戻る','reopen','','wide'),'pending');return}if(a==='beginOuting'){let [id,k]=arg.split('|');if(Game.beginOuting(s,id,+k))sync();else freeTimeUnavailable();return}if(a==='dayNear'){if(s.pending?.type!=='day')return;show('近侍を変更する',`<p>自由時間は消費しません。</p>${attendant203('dayNearSet')}${btn('戻る','reopen','','wide')}`,'pending',true);return}if(a==='dayNearSet'){if(s.pending?.type!=='day'||arg===s.near||!Game.active(s).some(x=>x.id===arg))return;if(Game.setNear(s,arg)){s.pending.who=arg;s.pending.text=Game.nearLine(s,'nearDay');sync();}return}if(['dayPlaces','ask207','spend207','budget207'].includes(a)){
 if(s?.pending?.type!=='day')return;
 const [k,id]=String(arg||'').split('|');
 if(a==='dayPlaces')places207();

 if(a==='budget207')budget207();
 if(a==='ask207')ask207(k,id);
 if(a==='spend207'){if(Game.choose207(s,k,id))resolved();else budget207()}
 return}if(a==='dailyPlace'){if(Game.beginDailyAt(s,arg))sync();else toast('今はその場所に読める日常がありません。');return}if(a==='dayChat'||a==='dayDuty'||a==='daySpecial'){let title=a==='dayChat'?'誰と話す？':a==='dayDuty'?'誰と内番をする？':'誰を迎える？';let html=a==='daySpecial'?forgeList203(Game.candidates(s)):Game.available(s).map(x=>`<div class="row listitem ${a==='dayDuty'?'duty206':''}">${portrait(x.id)}<div class="grow"><strong>${h(Game.get(x.id).name)}</strong></div>${a==='dayChat'?btn('話す','beginChat',x.id+'|random'):btn('馬当番','duty',x.id+'|garden')+btn('畑仕事','duty',x.id+'|tidy')}</div>`).join('');show(title,html+btn('戻る','reopen'),'pending');return}if(a==='beginChat'){let [id,t]=arg.split('|');if(Game.beginChat(s,id,t||'daily'))sync();else freeTimeUnavailable();return}if(a==='chatReply'){if(Game.chat(s,+arg))sync();return}if(a==='endChat'){if(Game.endChat(s))resolved();return}if(a==='duty'){if(Game.duty(s,...arg.split('|')))sync();else freeTimeUnavailable();return}if(a==='play'){running=!running;startTimer();save();render();if(running&&deferredEvent){deferredEvent.wasRunning=false;schedulePending();}if(s.pending&&modal.open&&!suspended)armAuto();return}if(a==='speed'){s.settings.speed=+arg;startTimer();sync();return}if(a==='next'){if(s.pending||modal.open||animating)return;if(Date.now()<cooldownUntil){toast('少し間を置いてから進めます');return;}progressLife();return}if(a==='tab'){tab=arg;render();window.scrollTo(0,0);return}if(a==='sword'){sword(arg);return}if(a==='talk'){let [id,t]=arg.split('|');if(Game.beginChat(s,id,t)){sync()}return}if(a==='near'){if(!s.pending){let start=s.logs.length;if(Game.setNear(s,arg)){tab='home';Game.result(s,'近侍の任命',start);resolved()}}return}if(a==='normal'||a==='special'){if(Game.beginForge(s,a,arg)){suspended=false;sync()}else toast('鍛刀の条件を満たしていません');return}if(a==='mission'){mission(arg);return}if(a==='journeyRetreat'){if((await ask195(s.pending?.genji?'調査を中断して帰還しますか？ 翌月以降、鍛刀所から再調査できます。':'ここまでの成果を持ち帰りますか？'))&&Game.journeyRetreat(s))sync();return}if(a==='reportQuick'){if(s.pending?.id==='report'&&!s.pending.puzzle?.answers.length&&(await ask195('既存の自動採点で提出しますか？'))){if(Game.finishPuzzle(s,true))resolved()}return}if(a==='skipReport'){if(Game.skipReport(s))resolved();return}if(a==='retreatMatch'){if((await ask195('調査を切り上げ、途中までの成果を持ち帰りますか？'))&&Game.retreatMatch(s))sync();return}if(a==='repairHint'){let p=s.pending,q=p?.puzzle;if(q?.kind==='repair'&&!p.attack){if(repairHints.has(q))repairHints.delete(q);else repairHints.add(q);pending()}return}if(a==='lastReply'){if(Game.farewell(s,+arg)){if(s.ending)hide();sync()}return}if(a==='raidDefense'){if(Game.raidDefense(s,+arg))sync();return}if(a==='raidRebuild'){if(Game.raidRebuild(s))sync();return}if(a==='rebuildTurn'){if(Game.rebuildTurn(s,+arg)){if(s.pending?.type==='result')resolved();else sync()}return}if(a==='rebuildFinish'){if(arg==='partial'&&!(await ask195('現在の紋様で結果を確定しますか？')))return;if(Game.rebuildFinish(s))resolved();return}if(a==='careStep'){if(Game.careStep(s,+arg))sync();return}if(a==='careFinish'){if(Game.careFinish(s))resolved();return}if(a==='repairFlip'){if(Game.repairFlip(s,+arg))sync();return}if(a==='repairNext'){if(Game.repairNext(s))sync();return}if(a==='journeyAdvance'){if(Game.journeyAdvance(s))sync();return}if(a==='journeyChoice'){if(Game.journeyChoice(s,+arg))sync();return}if(a==='gameContinue'){if(Game.gameContinue(s))sync();return}if(a==='revealSortieDrop'){if(Game.revealSortieDrop(s))sync();return}if(a==='finishSortieDrop'){if(Game.finishSortieDrop(s))sync();return}if(a==='journeyCare'){if(Game.journeyCare(s,+arg))resolved();return}if(a==='startJourney'||a==='startMission'){let ids=ordered194(body.querySelector('.team-picker'));if(!ids.length||ids.length>CFG.journey.teamMax){toast('1～'+CFG.journey.teamMax+'振りを選択してください');return}if(ids.some(id=>{const x=Game.get(id)&&s.swords.find(x=>x.id===id);return x&&x.fatigue>=60&&x.fatigue<75})&&!(await ask195('要休養の刀剣男士がいます。該当する1振りにつき信頼−5、結束−1。体力が25以下になると次回から出撃できません。この部隊で出発しますか？')))return;let policy=+($('journeyPolicy')?.value||0);if(a==='startJourney'?Game.startJourney(s,arg,ids,policy):Game.startMission(s,arg,ids,policy))sync();else toast('霊力または参加条件を確認してください');return}if(a==='crisis'){Game.startCrisis(s);sync();return}if(a==='answer'){Game.answer(s,arg);sync();return}if(a==='resetPuzzle'){s.pending.puzzle.answers=[];sync();return}if(a==='finishPuzzle'||a==='autoPuzzle'){let r=Game.finishPuzzle(s,a==='autoPuzzle');if(r){resolved()}return}if(a==='manage'){manage();return}if(a==='policy'){s.policy=arg;Game.log(s,'運営方針を変更した。',null,'choice');if(Game.near(s)){const key=s.logs.length-1;Game.log(s,Game.get(Game.near(s)).management196[0],Game.near(s),'dialogue');s.logs[key].diaryKey=s.logs[key+1].diaryKey=key;}save();render();manage(s.logs.at(-1)?.text);return}if(a==='facility'){if(!s.pending&&s.resources>=200&&s.stability<100){s.resources-=200;let before=s.stability;s.stability=Game.clamp(s.stability+8);Game.log(s,'設備を修繕した。資源−200・安定度＋'+(s.stability-before)+'。',null,'choice');if(Game.near(s)){const key=s.logs.length-1;Game.log(s,Game.get(Game.near(s)).management196[1],Game.near(s),'dialogue');s.logs[key].diaryKey=s.logs[key+1].diaryKey=key;}save();render();manage(s.logs.at(-1)?.text)}return}if(a==='end'){show('人生の節目',`<p>ここで現在の人生記録を完成させますか？</p>${btn('円満引退','finish','retire')}${btn('後任へ引き継ぐ','finish','succession','',Game.years(s)<5)}${btn('任意の区切り','finish','chapter')}${btn('続ける','close')}`,'free');return}if(a==='finish'){Game.finish(s,arg);running=false;hide();sync();return}if(a==='save'){show('セーブ・バックアップ',`${btn('現在の状態を保存','saveNow')}${btn('JSONを書き出す','export')}${btn('JSONを読み込む','import')}${btn('貼り付けて読み込む','pasteJSON','','wide')}<p class="hint">ブラウザの保存データは消える場合があります。定期的な書き出しを推奨します。</p>`,'free');return}if(a==='saveNow'){save();toast('セーブを実行しました');return}if(a==='export'){portableBackup();return}if(a==='png'||a==='share'){if(s?.ending)await preparePhoto188(s,a==='share');return}if(a==='copy'){try{await navigator.clipboard.writeText(Share.text(s));toast('結果をコピーしました')}catch{show('結果テキスト',`<textarea rows="6" style="width:100%">${h(Share.text(s))}</textarea>`,'free')}return}if(a==='newLegacy'){if(sandboxMode){developerMenu();return}let legacy=Game.nextLegacy(s),settings={...s.settings};Save.remember(s);show('新しい人生',`<p>縁を引き継ぎ、誕生から始めます。名前は就任承諾後に登録します。</p>${btn('縁を引き継いで開始','confirmLegacy','','primary')}`,'legacy');return}if(a==='confirmLegacy'){let legacy=Game.nextLegacy(s),settings={...s.settings};s=Game.create('',legacy,undefined,settings);titleScreen=false;suspended=false;draftName='';tab='home';hide();startLifePlayback();sync();return}}
 document.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(b&&!b.disabled){cancelAuto();action(b.dataset.act,b.dataset.arg).then(()=>{if(!autoTimer)armAuto()}).catch(err=>{console.error(err);toast('処理に失敗しました')})}});
 $('settingsBtn').addEventListener('click',()=>{if(s?.pending&&modal.open)return;settings()});close.addEventListener('click',dismiss);modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
 document.addEventListener('change',e=>{let t=e.target;if(t.id==='themeSelect'){applyTheme(t.value);return}if(!s)return;if(t.classList.contains('teamCheck')){limitTeam(t);const picker=t.closest('.team-picker');if(picker){Game.rememberTeam(s,picker.dataset.mode,picker.dataset.mission,ordered194(picker));save();}return}if(t.id==='tempoMode'){if(!Object.hasOwn(Tempo.modes,t.value))return;s.settings.tempo=t.value;delete s.settings.dayPolicy;delete s.settings.skipOrdinarySortie;delete s.settings.quickResult;startTimer();save();render();settings();return}else if(t.id==='tempoDay'){s.settings.dayPolicy=t.value;save();return}else if(t.id==='tempoSkip'){s.settings.skipOrdinarySortie=t.checked;save();return}else if(t.id==='autoCheck'){s.settings.auto=t.checked;save();armAuto()}else if(t.dataset.setting){s.settings[t.dataset.setting]=t.checked;save();render()}else if(t.id==='detail'){if(Game.setTimeDetail(s,t.value)){save();render();}settings()}else if(t.id==='debugChar'){debugId=t.value;debug()}else if(t.id==='debugTopic'){debugTopic=t.value;debug()}});
 $('importFile').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';restoreBackup(f)});
 // 外部からテスト用に状態を読める。変更はエンジン関数経由で行う。
 window.YaibaDebug={get state(){return s},render:sync};
 Sound205.init(()=>[s,titleScreen,!suspended&&modalKind==='pending']);
 render();


// 開発用メニュー：タイトル画面のヘッダー「刃」を1秒長押し。
const secretMark=$('secretMark');
let secretPress=null;
const secretAvailable=()=>titleScreen&&!sandboxMode&&!modal.open&&!document.hidden;
function cancelSecretPress(){if(!secretPress)return;clearTimeout(secretPress.timeout);secretPress=null;}
function startSecretPress(input){if(secretPress||!secretAvailable())return;const press={...input};secretPress=press;press.timeout=setTimeout(()=>{if(secretPress!==press)return;secretPress=null;if(secretAvailable())enterDev();},1000);}
secretMark.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||!secretAvailable())return;e.preventDefault();startSecretPress({pointerId:e.pointerId,x:e.clientX,y:e.clientY});});
document.addEventListener('pointermove',e=>{if(secretPress?.pointerId===e.pointerId&&Math.hypot(e.clientX-secretPress.x,e.clientY-secretPress.y)>12)cancelSecretPress();});
for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,e=>{if(secretPress?.pointerId===e.pointerId)cancelSecretPress();},true);
secretMark.addEventListener('contextmenu',e=>e.preventDefault());
secretMark.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)startSecretPress({key:e.key});}});
secretMark.addEventListener('keyup',e=>{if(secretPress?.key===e.key)cancelSecretPress();});
secretMark.addEventListener('blur',cancelSecretPress);
window.addEventListener('blur',cancelSecretPress);
document.addEventListener('visibilitychange',cancelSecretPress);
function springGuideText(){return '恋刀本編8話読了後15年以上、60歳以上、通算近侍10年以上、好感100・信頼95以上。相手が行動可能な時「変わらないひと」が一度発生。真名は不要。神隠しから二人で帰った場合は帰還の記憶が残る。誘いを保留した間は再度の誘いを優先し、寿命・病死の際には約束の機会を残す。最初の三択はどれでも可。「最後の日まで一緒にいよう」で約束し、以後は神隠しが発生しない。条件を満たしたまま寿命・病死で特別終幕。約束を見送ると再提示なし。引退や襲撃死は対象外。'}
function springPage(p){
 const q=Game.springScene(p),talk=t=>person(p.who,t),choice=(t,i)=>btn(t,'resolve',i,'choice wide'),me=t=>'<p class="player-reply">◆ '+h(t)+'</p>';
 let out='<article class="spring187"><small>恋刀　／　古いアルバム</small>'+supplyText(q.intro)+talk(q.open);
 if(p.choice==null)return out+'</article>'+q.labels.map(choice).join('');
 out+='<section data-follow>'+me(q.labels[p.choice])+talk(q.replies[p.choice]);
 if(p.answer==null)return out+'<p>写真を手にしたまま、二人の話はこれからのことに移った。いつか別れの日が来る。それまでを、どう過ごそう。</p></section></article>'+choice(q.answers[0],3)+choice(q.answers[1],4);
 return out+me(q.answers[p.answer])+(p.answer===0?talk(q.pledge.slice(1,-1)):'<p>二人でアルバムを閉じた。今日は、昔の話をもう少し。</p>')+'</section></article>'+btn(p.endKey?'続きを見る':'閉じる','resolve',5,'primary wide')
}
function springEnding(st){
 const e=st.ending,who=id=>Game.get(id)?.name||'記録なし';
 return '<article class="spring187"><small>特別終幕　／　人の世で</small><h2>百年の約束</h2><blockquote>'+h(e.pledge)+'</blockquote>'+supplyText(e.text)+'<h3>二人の人生の記録</h3><dl>'+[['審神者',st.name],['享年',Math.floor(e.month/12)+'歳'],['在任期間',Math.floor((e.month-st.appointed)/12)+'年'],['初期刀',who(e.initial)],['最後の近侍',who(e.attendant)],['恋刀',who(e.partner)],['恋刀としての年月',e.span],['終了理由',e.reason]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+h(v)+'</dd></div>').join('')+'</dl><div class="spring187After">'+portrait(e.partner)+'<strong>'+h(who(e.partner))+'</strong></div>'+supplyText(e.after)+'</article>'
}
function springShelf(){
 const t=devState()?JSON.parse(JSON.stringify(devState())):null,r=t?Game.springInfo(t):null;
 return brief197('hundred',[springGuideText()])+'<p>試遊は本編に保存されません。</p>'+(r?'<p>現在の恋刀　'+h(Game.get(r.id).name)+'<br>年齢 '+Game.age(t)+'／60　恋刀 '+r.yearsTogether+'／180か月　近侍 '+r.v.months+'／120か月<br>好感 '+r.x.affection+'／100　信頼 '+r.x.trust+'／95<br>'+(t.springPath?.accepted?'約束済み':t.springPath?'約束なし':r.ready?'条件達成':'条件未達')+(r.returned?'　境から帰還済み':'')+'</p>':'<p>本編で恋刀本編8話を読了した相手はいません。</p>')+Object.keys(VEIL).map(id=>devDetails(Game.get(id).name,['変わらないひと','境から帰った二人','人生の記録・老衰','人生の記録・病死'].map((title,i)=>btn(title,'devRun','spring:'+id+':'+i,'wide')).join(''))).join('')
}
function springTrial(key){
 const [,id,j]=key.split(':'),t=trialVeil('veil:'+id+':2'),x=t.swords.find(z=>z.id===id);
 t.pending=null;t.month=(j==='2'?86:j==='3'?69:63)*12;t.ageEnd=90*12;t.promoted=true;t.near=id;
 Object.assign(x.veil,{loveAt:28*12,months:240,returned:j==='1'});t.veilClosed=j==='1';
 if(j==='3')t.settings.peaceful=false;
 Game.springCheck(t);
 if(j==='2'||j==='3'){for(const i of [1,3,5])Game.resolve(t,i);Game.finish(t,j==='2'?'age':'illness')}
 return t
}
function veilPage(p){
 const id=p.who,q=VEIL[id],r=Game.veilStory(p),last=p.part===2;
 if(p.cut)return '<button type="button" class="veil-cut" data-act="resolve" data-arg="3"><i aria-hidden="true">✧</i>'+portrait(id,'veil-face')+'<small>'+h(Game.get(id).name)+'</small><strong>「'+h(q.call)+'」</strong><small>声の方を向く　›</small></button>';
 let out='<article class="veil-prose">'+supplyText(r.intro)+person(id,r.line)+(last?'<p class="veil-boundary">'+h(Game.veilBoundary)+'</p>':'')+'</article>';
 if(p.pick==null)return out+r.labels.map((t,i)=>btn(t,'resolve',i,'choice wide')).join('');
 const answer=j=>'<p class="player-reply">◆ '+h(r.labels[j])+'</p>'+person(id,r.replies[j]);
 out+='<section data-follow>'+answer(p.pick);
 if(last&&p.pick===2&&p.final==null)return out+'<p>'+(id==='heshikiri_hasebe'?'長谷部はゆっくりと指をほどいた。開いた掌を上に向けたまま、審神者の返事を待っている。':h(Game.get(id).name)+'は手を差し出して、審神者の返事を待った。')+'</p></section>'+btn('手を取って人の世を去る','resolve',5,'choice wide')+btn('手を引いて本丸へ戻る','resolve',6,'choice wide')+(p.again?'':btn(r.labels[3],'resolve',8,'choice wide'));
 if(p.final!=null)out+=answer(p.final);
 const gone=last&&(p.final??p.pick)===0;
 if(last)out+='<p>'+(gone?'審神者はその手を握り、二人で境を越えた。背後で人の世への道が閉じた。':'二人で戻って振り向くと、もうそこには見慣れた本丸の夜があるばかりだった。')+'</p>';
 return out+'</section>'+btn(gone?'結末を読む':last?'本丸へ':'閉じる','resolve',4,'primary wide');
}
function veilEnding(st){
 const e=st.ending;
 return '<article class="veil-end"><small>特別終幕</small><h2>神隠し</h2>'+supplyText(e.text)+'<h3>時の政府　失踪記録</h3><dl>'+[['審神者',st.name],['失踪時年齢',Math.floor(e.month/12)+'歳'],['在任期間',Math.floor((e.month-st.appointed)/12)+'年'],['初期刀',Game.get(st.initial||e.initial)?.name||'不詳'],['所属本丸',(st.province||'不詳')+'本丸'],['同時失踪刀剣',Game.get(e.partner).name],['失踪原因','不明'],['生存状況','不明'],['捜索状況','終了']].map(([a,b])=>'<div><dt>'+a+'</dt><dd>'+h(b)+'</dd></div>').join('')+'</dl>'+supplyText(e.after)+'</article>';
}
function veilShelf(only){
 const src=devState(),live=Array.isArray(src?.swords)?JSON.parse(JSON.stringify(src)):null,all=Object.entries(VEIL).filter(([id])=>id===only);
 const history=live?.nameHistory||{};
 const names=Game.chars().filter(c=>c.id===only).map(c=>{
  const scenes=Game.nameScenes209(c.id),saved=history[c.id],r=scenes.includes(saved?.scene)&&Number.isFinite(saved.at)?saved:null;if(!scenes.length)return '';
  return devDetails(c.name+'　'+(r?r.known?'判明済み':'回避済み':live?.swords.some(x=>x?.id===c.id)?'未経験':'未在籍'),(r?'<p>'+h(Game.nameStory({who:c.id,scene:r.scene}).title)+' ／ '+Math.floor(r.at/12)+'歳</p>':'')+scenes.map(scene=>btn(Game.nameStory({who:c.id,scene}).title,'devRun','trueName:'+c.id+':'+scene,'wide')).join(''))
 }).join('');
 return '<p>試遊は本編に保存されません。継承の場面は継承刀専用です。</p>'+devDetails('条件と抽選',brief197('veil',["18歳以上で恋刀本編8話を読了した相手が本丸で行動可能。神縁50・絆の条件1件で贈り物。贈り物から1年以上、神縁70・2件で約束。各段階の発生は条件達成から1〜12か月後。約束の3番目を選ぶと以降は発生しない。", "真名は就任後、回避を含め各振り生涯1回。偶発は就任年ごとに本丸で1抽選、前回イベントから5年以上、判明は最大2振り。継承5％・現代遠征2％・風邪の見舞い2％。機会がなかった年は11か月目に写真か荷物で1％。恋刀の自発告白はこの人数・間隔と別枠。18歳以上で本編読了から1年、好感90・信頼85以上なら年15％。偶発で回避した相手は自発告白もなし。", "最終条件は本編読了から5年、真名判明から1年、約束から2年、神縁90・好感95・信頼90以上。さらに会話24回・万屋と現代遠征計8回・連続近侍5年達成・誘い受諾4回・霊力供給受諾のうち3件。行動歴はその人生の累計。", "年1回、40歳未満5％、40代10％、50代15％、60代25％、70歳以上40％。近侍・神縁100・霊力供給受諾は各＋5、健康40以下＋10、余命3年以内＋20ポイント、上限80％。手を取ると失踪。本丸へ戻れば終了。迷った場合だけ3年後から再抽選、誘いは合計2回まで。任意終了時の割り込みなし。", "贈り物・約束で数える絆は連続近侍10年か通算20年で計1件、万屋・現代遠征計10回、霊力供給受諾、継承刀・初期刀・初鍛刀のいずれか、会話30回、誘いに5回応じることで各1件。人物別の状況は「神隠し・神縁」で確認。", "神縁は継承8・初期刀5・初鍛刀3のいずれかに、恋刀読了10、近侍通算1年ごと2、連続10年達成10、供給受諾15、手動行動と物語の選択分を加算。手動は会話＋1×3、当番＋1×2、万屋＋2×2、現代遠征＋3×2、誘い＋2×2、風邪＋2×1まで、年間合計上限8。贈り物は選択順に＋10／3／8、約束は＋10／5／0。"]))+'<h3>真名の記録と試遊</h3>'+names+(all.length?'<h3>神縁と境の夜</h3>':'')+
 all.map(([id,q])=>{
   const x=live?.swords.find(z=>z?.id===id);let info=null;
   if(x){try{info=Game.veilInfo(live,x)}catch(err){console.warn('神縁の記録を読み取れません',err)}}
   let stat=x?'記録を読み取れませんでした':'本編では未在籍';
   if(info){
    const {v,flags,count,score,book,ready,rate}=info;
    stat='神縁 '+score+'／100　成立 '+count+'条件　'+(live.veilClosed?'終了':ready?'最終抽選対象（年'+rate+'％）':v.stage===2?'約束済み':v.stage===1?'贈り物を受領':book?'恋刀読了':'未読了')+'<br>近侍 '+v.months+'か月（連続 '+v.chain+'）／外出 '+v.trips+'／会話 '+v.talk+'／誘い '+v.invites+'<br>'+(flags.join('・')||'成立条件なし')+(v.due!=null?'<br>予定まで '+Math.max(0,v.due-live.month)+'か月':'');
   }
   if(info){
    const {v,goals,rec}=info;
    stat+='<br>最終条件 '+goals.filter(Boolean).length+'／3　'+['会話','外出','連続近侍','誘い','供給'].map((t,i)=>(goals[i]?'✓':'◇')+t).join(' ')+'<br>好感 '+x.affection+'／95　信頼 '+x.trust+'／90<br>'+[['読了',v.loveAt,60],['真名',rec?.known?rec.at:null,12],['約束',v.promiseAt,24]].map(([k,m,d])=>k+' '+(m==null?'未達':(live.month-m)+'／'+d+'か月')).join('・')+(v.retryAt&&!live.veilClosed?'<br>再抽選まで最短'+Math.max(0,v.retryAt-live.month)+'か月':'')
   }
   return devDetails(Game.get(id).name+(info?'　神縁 '+info.score:''),'<p>'+stat+'</p>'+['贈り物','約束','境の夜'].map((n,j)=>{
    const a=Game.veilStory({who:id,part:j});
    return devDetails(n+'　'+a.title,(j===2?person(id,q.call):'')+supplyText(a.intro)+person(id,a.line)+(j===2?'<p>'+h(Game.veilBoundary)+'</p>':'')+a.labels.map((l,i)=>'<p>◆ '+h(l)+'</p>'+person(id,a.replies[i])).join('')+btn('この場面を試す','devRun','veil:'+id+':'+j,'wide'));
   }).join('')+btn('二度目の誘いを試す','devRun','veil:'+id+':4','wide')+(twin12[id]?devDetails('兄弟二振りでの神隠し',
    '<p>'+h(Game.get(id).name)+'の恋刀全八話と'+h(Game.get(twin12[id].other).name)+'の忠臣第六話を終え、通常の誘いの条件を満たす。二振りの帰還を待つ。</p>'+
    btn('兄弟の神隠しを試す','devRun',id==='higekiri'?'genji:3':'genji:4','wide')):'')+devDetails('失踪記録と結末',supplyText(q.after)+btn('結末を試す','devRun','veil:'+id+':3','wide')));
 }).join('');
}
function trialVeil(key){
 const [,id,index]=key.split(':'),j=Number(index);
 if(!VEIL[id]||![0,1,2,3,4].includes(j))return null;
 const t=devMakeState('resonance:'+id+':0'),x=t.swords.find(a=>a.id===id);
 t.pending=null;t.logs=[];x.trust=x.affection=100;
 const v=Game.veilInfo(t,x).v;Object.assign(v,{points:100,talk:30,trips:10,stage:Math.min(2,j),giftAt:t.month-24,promiseAt:t.month-12});
 if(j>=2){t.month+=12*24;v.loveAt=t.month-120;v.invites=4;t.nameHistory={[id]:{at:t.month-48,known:true,scene:'tell'}}}if(j===4)v.retryAt=t.month;
 Game.veilOpen(t,id,v.stage,'night');
 if(j===3){for(const i of [3,0,4])Game.resolve(t,i);}
 return t;
}
function achievementView(filter='all',preview=false){
 preview=preview&&sandboxMode;
 const all=achievementCatalog(),got=preview?Object.fromEntries(all.map(x=>[x.id,{}])):Save.achievements(),count=list=>list.filter(a=>got[a.id]).length;
 const groups=[['life','本丸と人生'],['inherit','本丸継承'],['raid','本丸襲撃'],['audit','監査の深度'],['meet','刀剣との縁'],['guest','特殊な出会い'],['loyal','忠臣'],['story','恋刀'],['end','終幕'],['veil','秘められた結末'],['hundred','百年の約束'],['read','過去の記録']];
 const group=a=>{const [t,u,id]=a.id.split(':');if(t==='kebi')return 'guest';if(/^audit[BC]191$/.test(t))return 'audit';if(t==='end'&&id&&['veil','hundred'].includes(u))return u;return t==='reading'?'story':groups.some(g=>g[0]===t)?t:'life'};
 const done=count(all);
 const top='<div class="ach-summary"><strong>獲得した実績　'+done+' / '+all.length+'</strong><progress max="'+all.length+'" value="'+done+'"></progress><div class="row">'+[['all','すべて'],['yes','解除済み'],['no','未解除']].map(([k,t])=>btn(t,preview?'trialFilter':'achievementFilter',k,filter===k?'primary':'')).join('')+'</div>';
 const list=groups.map(([k,t])=>{
  const a=all.filter(x=>group(x)===k),vis=a.filter(x=>filter==='all'||(filter==='yes')===!!got[x.id]);
  if(!vis.length)return '';
  return '<details '+(vis.length<=12?'open':'')+' class="ach-group"><summary>'+t+'　'+count(a)+' / '+a.length+'</summary><div class="achievement-grid">'+vis.map(x=>{
    const lock=!got[x.id],secret=lock&&x.id.startsWith('end:veil');
    return '<details class="achievement-tile '+(secret?'locked secret193':lock?'locked':'')+'"><summary><span class="achievement-mark">'+(lock?'◇':'✿')+'</span><strong>'+h(secret?'？？？':x.title)+(secret?'':LifeStats.badge(x.id,true))+'</strong><small>'+(lock?'未解除':'解除済み')+'</small></summary><small>'+h(secret?'秘密の実績':x.desc)+'</small>'+(lock?'':'<small>'+h(got[x.id]?.stamp||'')+'</small>')+'</details>'
   }).join('')+'</div></details>'
 }).join('');
 show(preview?'実績全解除・試遊':'実績一覧',(preview?btn('裏コマンドへ戻る','devSection','home','wide')+'<p>確認用の表示です。本編の実績や集計には反映されません。</p>':'')+top+LifeStats.status(true)+'<input type="search" class="wide" id="find192" placeholder="実績名・刀剣男士名で検索" aria-label="実績を検索">'+(list||'<p>該当する実績はありません。</p>')+(preview?'':LifeStats.footer()),preview?'trialAchievements':'free');LifeStats.fill(body,null,sandboxMode||preview,true);$('find192').oninput=function(){const term=this.value.trim().normalize('NFKC');for(const g of body.querySelectorAll('.ach-group')){let n=0;for(const tile of g.querySelectorAll('.achievement-tile')){let ok=tile.textContent.normalize('NFKC').includes(term);tile.style.display=ok?'':'none';if(ok)n++}g.hidden=!n;g.open=!!term||n<=12}};body.scrollTop=0;
}


})();
