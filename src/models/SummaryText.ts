export interface ISummaryText   {
        
        /** type of element */
        type?: string | undefined
        
        /** *text of the reasoning chain section* text of the reasoning chain  section summarizing the model's thought process */
        text?: string | undefined

    [key: string]: any;

    }

export class SummaryText  implements ISummaryText {

    
    /** type of element */

    type?: string | undefined;

    
    /** *text of the reasoning chain section* text of the reasoning chain  section summarizing the model's thought process */

    text?: string | undefined;

    [key: string]: any;


    constructor(data?: ISummaryText) {

    if (data) {
        for (var property in data) {
            if (data.hasOwnProperty(property))
                (<any>this)[property] = (<any>data)[property];
        }
    }

    }

    init(data?: any) {
        if (data) {
            for (var property in data) {
                if (data.hasOwnProperty(property))
                    this[property] = data[property];
            }
            this.type = data["type"];
            this.text = data["text"];
        }
    }

    static fromJS(data: any): SummaryText {
        data = typeof data === 'object' ? data : {};


        let result = new SummaryText();
        result.init(data);
        return result;
    }

    toJSON(data?: any) {
        data = typeof data === 'object' ? data : {};

        
        
        data["type"] = this.type;
        data["text"] = this.text;
        return data;
    }
}