import { PlayCircleIcon } from "lucide-react";
import { ButtonDefaultForm } from "../ButtonDefaultForm";
import { Cycles } from "../Cycles";
import { InputDefaultForm } from "../InputDefaultForm";

export function MainForm() {
  return (
    <form className='form' action="">
      <div className="formRow">
        <InputDefaultForm labelText='Tarefa' id="meuInput" type='text' placeholder='Digite algo'/>
      </div>

      <div className="formRow">
				<p>Lorem ipsum dolor sit amet.</p>
      </div>

			<div className="formRow">
        <Cycles/>
      </div>

			<div className="formRow">
        <ButtonDefaultForm icon={< PlayCircleIcon/>} />
      </div>
    </form>
  )
}