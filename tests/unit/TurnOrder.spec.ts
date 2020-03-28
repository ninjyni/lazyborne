import { shallowMount, Wrapper } from "@vue/test-utils";
import TurnOrder from "@/components/TurnOrder.vue";

describe("TurnOrder", () => {
  let wrapper: Wrapper<Vue>;

  beforeEach(() => {
    wrapper = shallowMount(TurnOrder);
  });

  afterEach(() => {
    wrapper.destroy();
  });

  it("clears past turns when new round is started", () => {
    wrapper.setData({ usedTurns: ["1", "2", "1", "N", "2", "N"] });
    (wrapper.vm as any).startNewRound();
    expect((wrapper.vm as any).usedTurns.length).toBe(0);
  });

  describe("Peeking next turn", () => {
    it("retains order of remaining turns", () => {
      const remaining = ["1", "2", "1", "N"];
      wrapper.setData({ remainingTurns: remaining });
      (wrapper.vm as any).peekNextTurn();
      expect((wrapper.vm as any).remainingTurns).toEqual(remaining);
    });
  
    it("retains used turns", () => {
      const used = ["1", "N", "2"];
      wrapper.setData({ usedTurns: used });
      wrapper.setData({ remainingTurns: ["1", "2", "N"] });
      (wrapper.vm as any).peekNextTurn();
      expect((wrapper.vm as any).usedTurns).toEqual(used);
    });
  
    it("initializes new round when used on last turn", () => {
      wrapper.setData({ usedTurns: ["1", "2", "1", "N", "2", "N"] });
      (wrapper.vm as any).peekNextTurn();
      expect((wrapper.vm as any).usedTurns.length).toBe(0);
      expect((wrapper.vm as any).remainingTurns.length).toBe(6);
    });
  });
});
