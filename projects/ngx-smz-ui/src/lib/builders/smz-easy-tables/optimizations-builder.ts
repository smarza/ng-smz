import { SmzEasyTableBuilder } from './state-builder';

export class SmzEasyTableOptimizationsBuilder {
  constructor(private tableBuilderRef: SmzEasyTableBuilder) {
    this.tableBuilderRef.tableState.config.throttle.isEnabled = true;
    this.tableBuilderRef.tableState.globalSearch.isOptimized = true;
  }

  public disable(...optimizations: Array<'data-source' | 'global-search'>): SmzEasyTableOptimizationsBuilder {

    optimizations.forEach(optimization => {
      switch (optimization) {
      case 'data-source':
        this.tableBuilderRef.tableState.config.throttle.isEnabled = false;
        break;

      case 'global-search':
        this.tableBuilderRef.tableState.globalSearch.isOptimized = false;
        break;

      default:
        break;
      }
    });

    return this;
  }

  public disableDataSourceOtimization(miliseconds: number): SmzEasyTableOptimizationsBuilder {
    this.tableBuilderRef.tableState.config.throttle.method = 'fixed';
    this.tableBuilderRef.tableState.config.throttle.interval = miliseconds;
    return this;
  }
  public setDataSourceOtimization(method: 'auto' | 'fixed', initialInterval: number = 500, autoIncrementation: number = 200): SmzEasyTableOptimizationsBuilder {
    // autoIncrementation é o próximo intervalo de segurança.
    // Ele será calculado com base em xxx% sobre último tempo de preparação do dado.
    // Exemplo autoIncrementation = 200, significa que o próximo intervalo será 200% ou seja o dobro do último tempo de processamento registrado.
    // Isso evitará traffic jam no fluxo de dados.
    // Esta otimização irá garantir que o primeiro e o ultimo dado sejam visualizados na tabela, porém os intermediários serão administrados por esse intervalo seguro.

    this.tableBuilderRef.tableState.config.throttle.method = method;
    this.tableBuilderRef.tableState.config.throttle.interval = initialInterval;
    this.tableBuilderRef.tableState.config.throttle.incrementPercentage = autoIncrementation;
    return this;
  }

  public setGlobalSearchOtimization(initialInterval: number = 500, autoIncrementation: number = 200): SmzEasyTableOptimizationsBuilder {
    this.tableBuilderRef.tableState.globalSearch.isOptimized = true;
    this.tableBuilderRef.tableState.globalSearch.interval = initialInterval;
    this.tableBuilderRef.tableState.globalSearch.incrementPercentage = autoIncrementation;
    return this;
  }

  public get table(): SmzEasyTableBuilder {
    return this.tableBuilderRef;
  }

}
