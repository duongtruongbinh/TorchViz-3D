// Printed by the page code of lab 1.2 on 500 customers of the Iranian Churn set (UCI 563, 300 duplicate rows removed).

/** Logistic regression trained on n labelled customers, mean AUC of 20 draws. */
export const TRAINED_AUC: ReadonlyArray<readonly [customers: number, auc: number]> = [[20, 0.844], [50, 0.891], [100, 0.905], [300, 0.915], [1000, 0.92], [2000, 0.923]];
/** jev-1.16.0 on the same 500 customers without any label, run on 2027-01-01. */
export const JEV_AUC = 0.905;
/** Random forest trained on 2000 labelled customers. */
export const FOREST_AUC = 0.986;
