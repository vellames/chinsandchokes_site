/** One thing the site can do. A use case has a single public method and talks only to ports. */
export interface UseCase<Input, Output> {
  execute(input: Input): Promise<Output>;
}
